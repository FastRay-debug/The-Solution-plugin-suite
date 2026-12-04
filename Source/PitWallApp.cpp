// The Pit Wall - standalone app, Windows right-click menu and watch folder (Billet Audio Works).
//   Pit Wall.exe                         -> the app: drop files, pick -18 / -20 / Custom, LEVEL THEM, or watch a folder
//   Pit Wall.exe --target -18 <files>    -> right-click menu: small progress window, then it closes (sleeps when done)
//   Pit Wall.exe --custom <files>        -> right-click "Custom...": asks for the target first
//   Pit Wall.exe --watch                 -> starts watching the folder you picked last time
// Results go into a "Gain staged" folder next to each file; originals are never touched.
// Every run writes a numbered log: %LOCALAPPDATA%\Billet Audio Works\Logs\Pit Wall log N.txt (never deleted).
// Shortcuts: Ctrl+O add files, Enter level them, 1 = -18, 2 = -20, 3 = custom target, W = watch folder on/off,
//            Ctrl+Shift+W = pick the watch folder, Delete = clear the list, Esc = stop.
#include <juce_gui_extra/juce_gui_extra.h>
#include <juce_audio_formats/juce_audio_formats.h>
#include "PitWallFiles.h"
#include <map>
#include <cmath>

namespace
{
    const juce::Colour orange (0xffff7a1a), gunmetal (0xff1d2025), panel (0xff2a2e35), amber (0xffffc23a), text (0xffe8e8e8);

    juce::File logFolder()
    {
        auto d = juce::File (juce::SystemStats::getEnvironmentVariable ("LOCALAPPDATA", {}));
        if (! d.isDirectory()) d = juce::File::getSpecialLocation (juce::File::userApplicationDataDirectory);
        return d.getChildFile ("Billet Audio Works").getChildFile ("Logs");
    }

    struct Log
    {
        juce::File file;
        Log()
        {
            logFolder().createDirectory();
            for (int n = 1;; ++n) { file = logFolder().getChildFile ("Pit Wall log " + juce::String (n) + ".txt"); if (! file.exists()) break; }
            write ("===== The Pit Wall - " + juce::Time::getCurrentTime().toString (true, true) + " =====");
        }
        void write (const juce::String& s) { file.appendText (s + "\n", false, false, "\r\n"); }
    };

    juce::PropertiesFile& settings()
    {
        static juce::PropertiesFile::Options o = [] { juce::PropertiesFile::Options x; x.applicationName = "The Pit Wall"; x.filenameSuffix = ".settings";
                                                      x.folderName = "Billet Audio Works"; x.osxLibrarySubFolder = "Application Support"; return x; }();
        static juce::PropertiesFile f (o);
        return f;
    }
}

class PitWallWindowContent final : public juce::Component, public juce::FileDragAndDropTarget, private juce::Thread, private juce::Timer
{
public:
    PitWallWindowContent (bool quickMode, float target, juce::StringArray startFiles, bool watchAtStart)
        : juce::Thread ("Pit Wall files"), quick (quickMode)
    {
        fm.registerBasicFormats();
        params.targetDb = target;
        params.ceilingDb = (float) settings().getDoubleValue ("ceiling", -6.0);
        watchDir = juce::File (settings().getValue ("watchFolder"));

        for (auto* b : { &b18, &b20, &bCustom, &bAdd, &bGo, &bWatch, &bPick })
        { addAndMakeVisible (*b); b->setColour (juce::TextButton::buttonColourId, panel); b->setColour (juce::TextButton::textColourOffId, text); }
        bGo.setColour (juce::TextButton::buttonColourId, orange); bGo.setColour (juce::TextButton::textColourOffId, juce::Colours::black);
        b18.onClick = [this] { setTarget (-18.0f); };  b20.onClick = [this] { setTarget (-20.0f); };
        bCustom.onClick = [this] { askTarget ([] (float) {}); };
        bAdd.onClick = [this] { addFiles(); };          bGo.onClick = [this] { start(); };
        bWatch.onClick = [this] { toggleWatch(); };     bPick.onClick = [this] { pickWatch(); };
        b18.setTooltip ("Target -18 dBFS RMS (1)"); b20.setTooltip ("Target -20 dBFS RMS (2)"); bCustom.setTooltip ("Your own target (3)");
        bAdd.setTooltip ("Add files (Ctrl+O)"); bGo.setTooltip ("Level them (Enter)"); bWatch.setTooltip ("Watch folder on / off (W)"); bPick.setTooltip ("Pick the watch folder (Ctrl+Shift+W)");
        addAndMakeVisible (list); list.setMultiLine (true); list.setReadOnly (true); list.setScrollbarsShown (true);
        list.setColour (juce::TextEditor::backgroundColourId, panel); list.setColour (juce::TextEditor::textColourId, text);
        list.setColour (juce::TextEditor::outlineColourId, juce::Colours::transparentBlack);
        list.setFont (juce::FontOptions (14.0f));
        setWantsKeyboardFocus (true);
        for (auto& f : startFiles) addPath (juce::File (f));
        setSize (quick ? 460 : 640, quick ? 220 : 460);
        refresh();
        if (quick) start();
        if (watchAtStart) toggleWatch();
    }
    ~PitWallWindowContent() override { stopThread (4000); }

    std::function<void()> onFinishedQuick;

    void paint (juce::Graphics& g) override
    {
        g.fillAll (gunmetal);
        auto r = getLocalBounds().reduced (14);
        g.setColour (orange); g.setFont (juce::FontOptions (20.0f, juce::Font::bold));
        g.drawText ("THE PIT WALL", r.removeFromTop (28), juce::Justification::centredLeft, true);
        g.setColour (amber); g.setFont (juce::FontOptions (22.0f, juce::Font::bold));
        g.drawText (juce::String (params.targetDb, 1), getLocalBounds().reduced (14).removeFromTop (28), juce::Justification::centredRight, true);
        g.setColour (text.withAlpha (0.7f)); g.setFont (juce::FontOptions (13.0f));
        g.drawFittedText (status, statusArea, juce::Justification::centredLeft, 2);
        if (total > 0)
        {
            auto bar = progressArea.toFloat();
            g.setColour (panel); g.fillRoundedRectangle (bar, 4.0f);
            g.setColour (orange); g.fillRoundedRectangle (bar.withWidth (bar.getWidth() * (float) done / (float) total), 4.0f);
        }
    }
    void resized() override
    {
        auto r = getLocalBounds().reduced (14); r.removeFromTop (34);
        if (! quick)
        {
            auto row = r.removeFromTop (32);
            for (auto* b : { &b18, &b20, &bCustom }) { b->setBounds (row.removeFromLeft (84)); row.removeFromLeft (6); }
            bGo.setBounds (row.removeFromRight (120)); row.removeFromRight (6); bAdd.setBounds (row.removeFromRight (100));
            r.removeFromTop (8);
            auto row2 = r.removeFromBottom (30);
            bWatch.setBounds (row2.removeFromLeft (150)); row2.removeFromLeft (6); bPick.setBounds (row2.removeFromLeft (150));
            r.removeFromBottom (8);
        }
        else for (auto* b : { &b18, &b20, &bCustom, &bAdd, &bGo, &bWatch, &bPick }) b->setVisible (false);
        progressArea = r.removeFromBottom (10); r.removeFromBottom (6);
        statusArea = r.removeFromBottom (36); r.removeFromBottom (6);
        list.setBounds (r);
    }

    bool keyPressed (const juce::KeyPress& k) override
    {
        const auto ctrl = k.getModifiers().isCommandDown(), shift = k.getModifiers().isShiftDown();
        if (ctrl && ! shift && k.getKeyCode() == 'O') { addFiles(); return true; }
        if (ctrl && shift && k.getKeyCode() == 'W') { pickWatch(); return true; }
        if (k.getKeyCode() == juce::KeyPress::returnKey) { start(); return true; }
        if (k.getKeyCode() == juce::KeyPress::escapeKey) { signalThreadShouldExit(); return true; }
        if (k.getKeyCode() == juce::KeyPress::deleteKey && ! isThreadRunning()) { files.clear(); results.clear(); refresh(); return true; }
        if (! ctrl && k.getTextCharacter() == '1') { setTarget (-18.0f); return true; }
        if (! ctrl && k.getTextCharacter() == '2') { setTarget (-20.0f); return true; }
        if (! ctrl && k.getTextCharacter() == '3') { askTarget ([] (float) {}); return true; }
        if (! ctrl && (k.getTextCharacter() == 'w' || k.getTextCharacter() == 'W')) { toggleWatch(); return true; }
        return false;
    }

    bool isInterestedInFileDrag (const juce::StringArray&) override { return true; }
    void filesDropped (const juce::StringArray& paths, int, int) override { for (auto& p : paths) addPath (juce::File (p)); refresh(); }

    void askTarget (std::function<void (float)> then)
    {
        auto* w = new juce::AlertWindow ("Custom target", "Target level in dBFS RMS (-30 to -6):", juce::MessageBoxIconType::NoIcon, this);
        w->addTextEditor ("t", juce::String (params.targetDb, 1));
        w->addButton ("OK", 1, juce::KeyPress (juce::KeyPress::returnKey)); w->addButton ("Cancel", 0, juce::KeyPress (juce::KeyPress::escapeKey));
        w->enterModalState (true, juce::ModalCallbackFunction::create ([this, w, then] (int res)
        {
            if (res == 1) { setTarget (juce::jlimit (-30.0f, -6.0f, w->getTextEditorContents ("t").getFloatValue())); then (params.targetDb); }
            else then (std::nanf (""));
        }), true);
    }

    Log log;
    void runAndClose (const juce::StringArray& paths) { closeWhenDone = true; filesDropped (paths, 0, 0); start(); }

private:
    bool quick, closeWhenDone = false;
    juce::AudioFormatManager fm;
    SolutionDSP::PitWallCore::Params params;
    juce::Array<juce::File> files;
    juce::StringArray results;
    juce::String status { "Drop audio files here, or press Ctrl+O." };
    std::atomic<int> done { 0 }, total { 0 };
    juce::Rectangle<int> statusArea, progressArea;
    juce::TextButton b18 { "-18" }, b20 { "-20" }, bCustom { "Custom..." }, bAdd { "Add files" }, bGo { "LEVEL THEM" }, bWatch { "Watch folder: off" }, bPick { "Pick folder..." };
    juce::TextEditor list;
    juce::File watchDir; bool watching = false;
    std::map<juce::String, juce::int64> seen;
    juce::CriticalSection lock;

    void setTarget (float t) { params.targetDb = t; settings().setValue ("target", t); status = "Target " + juce::String (t, 1) + " dBFS RMS, peaks under " + juce::String (params.ceilingDb, 0) + " dBFS."; repaint(); }

    void addPath (const juce::File& f)
    {
        if (f.isDirectory()) { for (auto& c : f.findChildFiles (juce::File::findFiles, false)) addPath (c); return; }
        if (PitWallFiles::isAudio (f) && f.getParentDirectory().getFileName() != "Gain staged" && ! files.contains (f)) files.add (f);
    }
    void addFiles()
    {
        auto chooser = std::make_shared<juce::FileChooser> ("Pick audio files", juce::File(), "*.wav;*.aif;*.aiff;*.flac;*.ogg;*.mp3;*.m4a;*.wma;*.caf");
        chooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles | juce::FileBrowserComponent::canSelectMultipleItems,
            [this, chooser] (const juce::FileChooser& c) { for (auto& f : c.getResults()) addPath (f); refresh(); });
    }
    void refresh()
    {
        juce::String s;
        { const juce::ScopedLock sl (lock);
          for (int i = 0; i < files.size(); ++i) s << files[i].getFileName() << (i < results.size() ? "   ->   " + results[i] : juce::String()) << "\n"; }
        list.setText (s, false);
        bWatch.setButtonText (watching ? "Watch folder: ON" : "Watch folder: off");
        repaint();
    }
    void start()
    {
        if (isThreadRunning() || files.isEmpty()) return;
        results.clear(); done = 0; total = files.size();
        status = "Levelling " + juce::String (files.size()) + " file(s) to " + juce::String (params.targetDb, 1) + " dBFS RMS...";
        log.write ("Target " + juce::String (params.targetDb, 1) + " dBFS RMS, ceiling " + juce::String (params.ceilingDb, 1) + " dBFS");
        startThread(); startTimerHz (10); refresh();
    }
    void run() override
    {
        for (int i = 0; i < files.size() && ! threadShouldExit(); ++i)
        {
            const auto r = PitWallFiles::processFile (files[i], params, fm);
            const juce::String line = r.ok ? r.message + "  (" + juce::String (r.inRmsDb, 1) + " in)  -> " + r.out.getFullPathName() : "SKIPPED: " + r.message;
            log.write (files[i].getFullPathName() + "  :  " + line);
            { const juce::ScopedLock sl (lock); results.add (r.ok ? r.message : "skipped: " + r.message); }
            ++done;
            juce::MessageManager::callAsync ([sp = juce::Component::SafePointer<PitWallWindowContent> (this)] { if (sp) sp->refresh(); });
        }
    }
    void timerCallback() override
    {
        if (watching) scanWatch();
        if (! isThreadRunning() && total > 0 && done >= total)
        {
            int ok = 0; for (auto& r : results) if (! r.startsWith ("skipped")) ++ok;
            status = "Done: " + juce::String (ok) + " of " + juce::String ((int) total) + " in \"Gain staged\". Originals untouched.";
            log.write (status); total = 0; refresh();
            if ((quick || closeWhenDone) && onFinishedQuick) { stopTimer(); juce::Timer::callAfterDelay (1500, [cb = onFinishedQuick] { cb(); }); }   // sleeps when done
            if (! watching) stopTimer();
        }
    }
    void toggleWatch()
    {
        if (! watchDir.isDirectory()) { pickWatch(); return; }
        watching = ! watching;
        settings().setValue ("watching", watching);
        if (watching) { seen.clear(); for (auto& f : watchDir.findChildFiles (juce::File::findFiles, false)) seen[f.getFullPathName()] = f.getSize(); startTimerHz (1); }
        status = watching ? "Watching " + watchDir.getFullPathName() + ": new audio files get levelled into \"Gain staged\"." : "Watch folder off.";
        log.write (status); refresh();
    }
    void pickWatch()
    {
        auto chooser = std::make_shared<juce::FileChooser> ("Pick the folder to watch", watchDir);
        chooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectDirectories, [this, chooser] (const juce::FileChooser& c)
        {
            if (c.getResult().isDirectory()) { watchDir = c.getResult(); settings().setValue ("watchFolder", watchDir.getFullPathName()); watching = false; toggleWatch(); }
        });
    }
    void scanWatch()
    {   // a new file is picked up once its size stops changing (so it's finished copying / exporting)
        if (isThreadRunning()) return;
        bool any = false;
        for (auto& f : watchDir.findChildFiles (juce::File::findFiles, false))
        {
            if (! PitWallFiles::isAudio (f)) continue;
            const auto key = f.getFullPathName(); const auto size = f.getSize();
            auto it = seen.find (key);
            if (it == seen.end()) { seen[key] = -size - 1; continue; }        // first sight: wait one more look
            if (it->second == -size - 1) { it->second = size; files.clear(); files.add (f); any = true; break; }
        }
        if (any) start();
    }
};

class PitWallApplication final : public juce::JUCEApplication
{
public:
    const juce::String getApplicationName() override    { return "The Pit Wall"; }
    const juce::String getApplicationVersion() override { return JUCE_APPLICATION_VERSION_STRING; }
    bool moreThanOneInstanceAllowed() override          { return true; }

    void initialise (const juce::String& cmd) override
    {
        auto args = juce::StringArray::fromTokens (cmd, true); for (auto& a : args) a = a.unquoted();
        float target = (float) settings().getDoubleValue ("target", -18.0);
        bool custom = false, watch = false; juce::StringArray filesIn;
        for (int i = 0; i < args.size(); ++i)
        {
            if (args[i] == "--target" && i + 1 < args.size()) target = juce::jlimit (-30.0f, -6.0f, args[++i].getFloatValue());
            else if (args[i] == "--custom") custom = true;
            else if (args[i] == "--watch") watch = true;
            else if (args[i].isNotEmpty() && ! args[i].startsWith ("--")) filesIn.add (args[i]);
        }
        const bool quick = filesIn.size() > 0 && ! custom;
        auto* content = new PitWallWindowContent (quick, target, quick ? filesIn : juce::StringArray(), watch);
        window = std::make_unique<Window>();
        window->setContentOwned (content, true);
        window->centreWithSize (content->getWidth(), content->getHeight());
        window->setVisible (true);
        content->onFinishedQuick = [] { juce::JUCEApplication::getInstance()->systemRequestedQuit(); };
        content->grabKeyboardFocus();
        if (custom && filesIn.size() > 0)   // right-click "Custom...": ask, then run like the quick menu and close when done
            content->askTarget ([this, filesIn, content] (float t) {
                if (std::isnan (t)) { systemRequestedQuit(); return; }
                content->runAndClose (filesIn);
            });
    }
    void shutdown() override { window.reset(); }
    void systemRequestedQuit() override { quit(); }

private:
    struct Window final : juce::DocumentWindow
    {
        Window() : juce::DocumentWindow ("The Pit Wall", juce::Colour (0xff1d2025), juce::DocumentWindow::closeButton | juce::DocumentWindow::minimiseButton)
        { setUsingNativeTitleBar (true); }
        void closeButtonPressed() override { juce::JUCEApplication::getInstance()->systemRequestedQuit(); }
    };
    std::unique_ptr<Window> window;
};

START_JUCE_APPLICATION (PitWallApplication)
