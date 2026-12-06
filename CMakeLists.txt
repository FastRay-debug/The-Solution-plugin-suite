cmake_minimum_required(VERSION 3.22)

project(TheSolutionSuite VERSION 0.3.0 LANGUAGES C CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

option(SOLUTION_BUILD_TESTS "Build the automated DSP test program (SuiteTests)" OFF)
option(SOLUTION_LICENSING "Build the licence activation screen (off until a store is chosen; the licence code is always compiled and tested)" OFF)
option(BUNDLE_SKINS "Embed skin faceplates in every plugin (OFF = plugins load them from the shared Skins folder)" OFF)

# Persistent dependency cache outside build/ so cleaning build/ never re-downloads JUCE/CLAP/RTNeural
set(FETCHCONTENT_BASE_DIR "${CMAKE_CURRENT_SOURCE_DIR}/deps_cache" CACHE PATH "Persistent dependency cache")

# Link the MSVC runtime statically so plugins load on PCs without the VC++ Redistributable
set(CMAKE_MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>")

include(FetchContent)

# 1. Fetch JUCE 8, CLAP Extensions, and RTNeural once for the entire suite
FetchContent_Declare(
    JUCE
    GIT_REPOSITORY https://github.com/juce-framework/JUCE.git
    GIT_TAG        8.0.7
    GIT_SHALLOW    TRUE
)

FetchContent_Declare(
    clap_juce_extensions
    GIT_REPOSITORY https://github.com/free-audio/clap-juce-extensions.git
    GIT_TAG        main
    GIT_SHALLOW    TRUE
)

FetchContent_Declare(
    RTNeural
    GIT_REPOSITORY https://github.com/jatinchowdhury18/RTNeural.git
    GIT_TAG        main
    GIT_SHALLOW    TRUE
)

# Signalsmith Stretch (MIT): time-stretch + pitch-shift for The Crate. Pinned release.
FetchContent_Declare(
    signalsmith_stretch
    GIT_REPOSITORY https://github.com/Signalsmith-Audio/signalsmith-stretch.git
    GIT_TAG        1.4.0
    GIT_SHALLOW    TRUE
)

set(RTNEURAL_STL ON CACHE BOOL "Use STL backend for RTNeural" FORCE)
FetchContent_MakeAvailable(JUCE clap_juce_extensions RTNeural signalsmith_stretch)

# ARA 2 (The Pit Wall: per-clip gain; The Crate: reads the vocal clip straight from the session). ARA is an extension of the
# VST3 / AU plug-in: the same file still works as a normal insert, and the host only uses ARA when you pick it in its ARA menu
# (LUNA 2.0+: the track's WARP button -> ARA). Needs Celemony's ARA SDK (Apache 2.0): set ARA_SDK_PATH to a recursive clone of
# releases/2.2.0, or leave it empty and it is fetched from GitHub like JUCE. OFF = exactly the plug-ins as before.
option(SOLUTION_ARA "Build The Pit Wall and The Crate with ARA 2 (fetches the ARA SDK)" OFF)
set(ARA_SDK_PATH "" CACHE PATH "ARA SDK folder (recursive clone of github.com/Celemony/ARA_SDK, releases/2.2.0); empty = fetch it")
set(SOLUTION_ARA_SDK_DIR "")
if(SOLUTION_ARA)
    if(ARA_SDK_PATH AND EXISTS "${ARA_SDK_PATH}/ARA_API/ARAInterface.h")
        set(SOLUTION_ARA_SDK_DIR "${ARA_SDK_PATH}")
    else()
        FetchContent_Declare(
            ara_sdk
            GIT_REPOSITORY https://github.com/Celemony/ARA_SDK.git
            GIT_TAG        releases/2.2.0
            GIT_SHALLOW    TRUE
            GIT_SUBMODULES_RECURSE TRUE
            SOURCE_SUBDIR  do-not-add-the-sdk-examples   # headers + library sources only; JUCE compiles what it needs
        )
        FetchContent_MakeAvailable(ara_sdk)
        set(SOLUTION_ARA_SDK_DIR "${ara_sdk_SOURCE_DIR}")
    endif()
    if(EXISTS "${SOLUTION_ARA_SDK_DIR}/ARA_API/ARAInterface.h" AND EXISTS "${SOLUTION_ARA_SDK_DIR}/ARA_Library/PlugIn/ARAPlug.h")
        juce_set_ara_sdk_path("${SOLUTION_ARA_SDK_DIR}")
        message(STATUS "[ARA] ARA SDK at ${SOLUTION_ARA_SDK_DIR} -> The Pit Wall and The Crate are built with ARA 2")
    else()
        message(WARNING "[ARA] SOLUTION_ARA is ON but the ARA SDK (with its ARA_API / ARA_Library submodules) wasn't found - building without ARA")
        set(SOLUTION_ARA OFF)
    endif()
endif()

# Ensure Windows WebView2 SDK headers are globally visible to all targets
if(WIN32)
    if(NOT EXISTS "${CMAKE_CURRENT_SOURCE_DIR}/webview2/build/native/include/WebView2.h")
        message(FATAL_ERROR "WebView2.h not found at ${CMAKE_CURRENT_SOURCE_DIR}/webview2/build/native/include/WebView2.h. Run Install.bat to download it.")
    endif()
    include_directories("${CMAKE_CURRENT_SOURCE_DIR}/webview2/build/native/include")
endif()

# Bundle shared WebView UI + optional 13 hyperrealistic /cars & /places skin faceplates
if(BUNDLE_SKINS)
    set(SOLUTION_BUNDLE_SKINS_VAL 1)
    juce_add_binary_data(SolutionSuiteUI SOURCES
        UI/index.html
        UI/remote.html
        UI/stage3d.bundle.js
        UI/xr.html
        UI/xr.bundle.js
        UI/modules/bunker_chassis.webp
        UI/modules/bunker_board.webp
        UI/modules/bunker_lid.webp
        UI/modules/bunker_card_input.webp
        UI/modules/bunker_card_sub.webp
        UI/modules/bunker_card_shelf.webp
        UI/modules/bunker_card_ms.webp
        UI/modules/bunker_card_ceiling.webp
        UI/modules/bunker_iso_assembled.webp
        UI/modules/bunker_front_assembled.webp
        UI/modules/matrix_front.webp
        UI/modules/mx_enclosure.webp
        UI/modules/mx_lfo_boards.webp
        UI/modules/mx_env_board.webp
        UI/modules/mx_patchbay_bus.webp
        UI/modules/mx_vu_assembly.webp
        UI/modules/mx_cables.webp
        UI/modules/bunker_iso_faceplate.webp
        UI/modules/bunker_iso_lid.webp
        UI/modules/bunker_iso_board.webp
        UI/modules/bunker_iso_chassis.webp
        UI/modules/bunker_iso_card_input.webp
        UI/modules/bunker_iso_card_sub.webp
        UI/modules/bunker_iso_card_shelf.webp
        UI/modules/bunker_iso_card_ms.webp
        UI/modules/bunker_iso_card_ceiling.webp
        UI/modules/scope_plate.webp
        UI/modules/crate_scene.webp
        UI/modules/crate_rig_assembled.webp
        UI/modules/crate_mixer.webp
        UI/modules/crate_plinth_a.webp
        UI/modules/crate_plinth_b.webp
        UI/modules/crate_platter.webp
        UI/modules/crate_slipmat.webp
        UI/modules/crate_record.webp
        UI/modules/crate_tonearm.webp
        UI/modules/hw_aether_front.webp
        UI/modules/hw_aether_left.webp
        UI/modules/hw_aether_reel0_front.webp
        UI/modules/hw_aether_reel0_left.webp
        UI/modules/hw_aether_reel0_right.webp
        UI/modules/hw_aether_reel1_front.webp
        UI/modules/hw_aether_reel1_left.webp
        UI/modules/hw_aether_reel1_right.webp
        UI/modules/hw_aether_right.webp
        UI/modules/hw_aether_scene.webp
        UI/modules/hw_anchor_front.webp
        UI/modules/hw_anchor_left.webp
        UI/modules/hw_anchor_right.webp
        UI/modules/hw_anchor_scene.webp
        UI/modules/hw_bridge_front.webp
        UI/modules/hw_bridge_left.webp
        UI/modules/hw_bridge_right.webp
        UI/modules/hw_bridge_scene.webp
        UI/modules/hw_bridge_tbar_front.webp
        UI/modules/hw_bridge_tbar_right.webp
        UI/modules/hw_innerspace_front.webp
        UI/modules/hw_innerspace_left.webp
        UI/modules/hw_innerspace_right.webp
        UI/modules/hw_innerspace_scene.webp
        UI/modules/hw_land_front.webp
        UI/modules/hw_land_left.webp
        UI/modules/hw_land_right.webp
        UI/modules/hw_land_scene.webp
        UI/modules/hw_loft_front.webp
        UI/modules/hw_loft_left.webp
        UI/modules/hw_loft_right.webp
        UI/modules/hw_loft_scene.webp
        UI/modules/hw_mosaic_front.webp
        UI/modules/hw_mosaic_left.webp
        UI/modules/hw_mosaic_right.webp
        UI/modules/hw_mosaic_scene.webp
        UI/modules/hw_orbit_front.webp
        UI/modules/hw_orbit_left.webp
        UI/modules/hw_orbit_right.webp
        UI/modules/hw_orbit_scene.webp
        UI/modules/hw_scope_front.webp
        UI/modules/hw_scope_left.webp
        UI/modules/hw_scope_right.webp
        UI/modules/hw_scope_scene.webp
        UI/modules/hw_pitwall_front.webp
        UI/modules/hw_pitwall_left.webp
        UI/modules/hw_pitwall_right.webp
        UI/modules/hw_pitwall_scene.webp
        UI/modules/hw_pitwall_face.webp
        UI/modules/hw_stage_front.webp
        UI/modules/hw_stage_left.webp
        UI/modules/hw_stage_xp_top.webp
        UI/modules/hw_stage_xp_faceplate.webp
        UI/modules/hw_stage_xp_meters.webp
        UI/modules/hw_stage_xp_boards.webp
        UI/modules/hw_stage_xp_enclosure.webp
        UI/modules/hw_land_xp_top.webp
        UI/modules/hw_land_xp_faceplate.webp
        UI/modules/hw_land_xp_meters.webp
        UI/modules/hw_land_xp_boards.webp
        UI/modules/hw_land_xp_enclosure.webp
        UI/modules/hw_loft_xp_top.webp
        UI/modules/hw_loft_xp_faceplate.webp
        UI/modules/hw_loft_xp_meters.webp
        UI/modules/hw_loft_xp_boards.webp
        UI/modules/hw_loft_xp_enclosure.webp
        UI/modules/hw_orbit_xp_top.webp
        UI/modules/hw_orbit_xp_faceplate.webp
        UI/modules/hw_orbit_xp_meters.webp
        UI/modules/hw_orbit_xp_boards.webp
        UI/modules/hw_orbit_xp_enclosure.webp
        UI/modules/hw_bridge_xp_top.webp
        UI/modules/hw_bridge_xp_faceplate.webp
        UI/modules/hw_bridge_xp_meters.webp
        UI/modules/hw_bridge_xp_boards.webp
        UI/modules/hw_bridge_xp_enclosure.webp
        UI/modules/hw_void_xp_top.webp
        UI/modules/hw_void_xp_faceplate.webp
        UI/modules/hw_void_xp_meters.webp
        UI/modules/hw_void_xp_boards.webp
        UI/modules/hw_void_xp_enclosure.webp
        UI/modules/hw_anchor_xp_top.webp
        UI/modules/hw_anchor_xp_faceplate.webp
        UI/modules/hw_anchor_xp_meters.webp
        UI/modules/hw_anchor_xp_boards.webp
        UI/modules/hw_anchor_xp_enclosure.webp
        UI/modules/hw_aether_xp_top.webp
        UI/modules/hw_aether_xp_faceplate.webp
        UI/modules/hw_aether_xp_meters.webp
        UI/modules/hw_aether_xp_boards.webp
        UI/modules/hw_aether_xp_enclosure.webp
        UI/modules/hw_mosaic_xp_top.webp
        UI/modules/hw_mosaic_xp_faceplate.webp
        UI/modules/hw_mosaic_xp_meters.webp
        UI/modules/hw_mosaic_xp_boards.webp
        UI/modules/hw_mosaic_xp_enclosure.webp
        UI/modules/hw_innerspace_xp_top.webp
        UI/modules/hw_innerspace_xp_faceplate.webp
        UI/modules/hw_innerspace_xp_meters.webp
        UI/modules/hw_innerspace_xp_boards.webp
        UI/modules/hw_innerspace_xp_enclosure.webp
        UI/modules/hw_scope_xp_top.webp
        UI/modules/hw_scope_xp_faceplate.webp
        UI/modules/hw_scope_xp_meters.webp
        UI/modules/hw_scope_xp_boards.webp
        UI/modules/hw_scope_xp_enclosure.webp
        UI/modules/hw_stage_right.webp
        UI/modules/hw_stage_scene.webp
        UI/modules/hw_void_front.webp
        UI/modules/hw_void_left.webp
        UI/modules/hw_void_right.webp
        UI/modules/hw_void_scene.webp
        UI/skins/lincoln69.jpg
        UI/skins/camaro71.jpg
        UI/skins/mach1.jpg
        UI/skins/eviltwin.jpg
        UI/skins/eldorado59.jpg
        UI/skins/cuda70.jpg
        UI/skins/gto67.jpg
        UI/skins/impala64.jpg
        UI/skins/rome.jpg
        UI/skins/giza.jpg
        UI/skins/aztec.jpg
        UI/skins/serengeti.jpg
        UI/skins/museum.jpg
        UI/skins/piano.jpg
        UI/skins/biolum.jpg
        UI/skins/abyssal.jpg
        UI/skins/velocityod.jpg
        UI/skins/hypercar.jpg
    )
else()
    set(SOLUTION_BUNDLE_SKINS_VAL 0)
    juce_add_binary_data(SolutionSuiteUI SOURCES
        UI/index.html
        UI/remote.html
        UI/stage3d.bundle.js
        UI/xr.html
        UI/xr.bundle.js
        UI/modules/bunker_chassis.webp
        UI/modules/bunker_board.webp
        UI/modules/bunker_lid.webp
        UI/modules/bunker_card_input.webp
        UI/modules/bunker_card_sub.webp
        UI/modules/bunker_card_shelf.webp
        UI/modules/bunker_card_ms.webp
        UI/modules/bunker_card_ceiling.webp
        UI/modules/bunker_iso_assembled.webp
        UI/modules/bunker_front_assembled.webp
        UI/modules/matrix_front.webp
        UI/modules/mx_enclosure.webp
        UI/modules/mx_lfo_boards.webp
        UI/modules/mx_env_board.webp
        UI/modules/mx_patchbay_bus.webp
        UI/modules/mx_vu_assembly.webp
        UI/modules/mx_cables.webp
        UI/modules/bunker_iso_faceplate.webp
        UI/modules/bunker_iso_lid.webp
        UI/modules/bunker_iso_board.webp
        UI/modules/bunker_iso_chassis.webp
        UI/modules/bunker_iso_card_input.webp
        UI/modules/bunker_iso_card_sub.webp
        UI/modules/bunker_iso_card_shelf.webp
        UI/modules/bunker_iso_card_ms.webp
        UI/modules/bunker_iso_card_ceiling.webp
        UI/modules/scope_plate.webp
        UI/modules/crate_scene.webp
        UI/modules/crate_rig_assembled.webp
        UI/modules/crate_mixer.webp
        UI/modules/crate_plinth_a.webp
        UI/modules/crate_plinth_b.webp
        UI/modules/crate_platter.webp
        UI/modules/crate_slipmat.webp
        UI/modules/crate_record.webp
        UI/modules/crate_tonearm.webp
        UI/modules/hw_aether_front.webp
        UI/modules/hw_aether_left.webp
        UI/modules/hw_aether_reel0_front.webp
        UI/modules/hw_aether_reel0_left.webp
        UI/modules/hw_aether_reel0_right.webp
        UI/modules/hw_aether_reel1_front.webp
        UI/modules/hw_aether_reel1_left.webp
        UI/modules/hw_aether_reel1_right.webp
        UI/modules/hw_aether_right.webp
        UI/modules/hw_aether_scene.webp
        UI/modules/hw_anchor_front.webp
        UI/modules/hw_anchor_left.webp
        UI/modules/hw_anchor_right.webp
        UI/modules/hw_anchor_scene.webp
        UI/modules/hw_bridge_front.webp
        UI/modules/hw_bridge_left.webp
        UI/modules/hw_bridge_right.webp
        UI/modules/hw_bridge_scene.webp
        UI/modules/hw_bridge_tbar_front.webp
        UI/modules/hw_bridge_tbar_right.webp
        UI/modules/hw_innerspace_front.webp
        UI/modules/hw_innerspace_left.webp
        UI/modules/hw_innerspace_right.webp
        UI/modules/hw_innerspace_scene.webp
        UI/modules/hw_land_front.webp
        UI/modules/hw_land_left.webp
        UI/modules/hw_land_right.webp
        UI/modules/hw_land_scene.webp
        UI/modules/hw_loft_front.webp
        UI/modules/hw_loft_left.webp
        UI/modules/hw_loft_right.webp
        UI/modules/hw_loft_scene.webp
        UI/modules/hw_mosaic_front.webp
        UI/modules/hw_mosaic_left.webp
        UI/modules/hw_mosaic_right.webp
        UI/modules/hw_mosaic_scene.webp
        UI/modules/hw_orbit_front.webp
        UI/modules/hw_orbit_left.webp
        UI/modules/hw_orbit_right.webp
        UI/modules/hw_orbit_scene.webp
        UI/modules/hw_scope_front.webp
        UI/modules/hw_scope_left.webp
        UI/modules/hw_scope_right.webp
        UI/modules/hw_scope_scene.webp
        UI/modules/hw_pitwall_front.webp
        UI/modules/hw_pitwall_left.webp
        UI/modules/hw_pitwall_right.webp
        UI/modules/hw_pitwall_scene.webp
        UI/modules/hw_pitwall_face.webp
        UI/modules/hw_stage_front.webp
        UI/modules/hw_stage_left.webp
        UI/modules/hw_stage_xp_top.webp
        UI/modules/hw_stage_xp_faceplate.webp
        UI/modules/hw_stage_xp_meters.webp
        UI/modules/hw_stage_xp_boards.webp
        UI/modules/hw_stage_xp_enclosure.webp
        UI/modules/hw_land_xp_top.webp
        UI/modules/hw_land_xp_faceplate.webp
        UI/modules/hw_land_xp_meters.webp
        UI/modules/hw_land_xp_boards.webp
        UI/modules/hw_land_xp_enclosure.webp
        UI/modules/hw_loft_xp_top.webp
        UI/modules/hw_loft_xp_faceplate.webp
        UI/modules/hw_loft_xp_meters.webp
        UI/modules/hw_loft_xp_boards.webp
        UI/modules/hw_loft_xp_enclosure.webp
        UI/modules/hw_orbit_xp_top.webp
        UI/modules/hw_orbit_xp_faceplate.webp
        UI/modules/hw_orbit_xp_meters.webp
        UI/modules/hw_orbit_xp_boards.webp
        UI/modules/hw_orbit_xp_enclosure.webp
        UI/modules/hw_bridge_xp_top.webp
        UI/modules/hw_bridge_xp_faceplate.webp
        UI/modules/hw_bridge_xp_meters.webp
        UI/modules/hw_bridge_xp_boards.webp
        UI/modules/hw_bridge_xp_enclosure.webp
        UI/modules/hw_void_xp_top.webp
        UI/modules/hw_void_xp_faceplate.webp
        UI/modules/hw_void_xp_meters.webp
        UI/modules/hw_void_xp_boards.webp
        UI/modules/hw_void_xp_enclosure.webp
        UI/modules/hw_anchor_xp_top.webp
        UI/modules/hw_anchor_xp_faceplate.webp
        UI/modules/hw_anchor_xp_meters.webp
        UI/modules/hw_anchor_xp_boards.webp
        UI/modules/hw_anchor_xp_enclosure.webp
        UI/modules/hw_aether_xp_top.webp
        UI/modules/hw_aether_xp_faceplate.webp
        UI/modules/hw_aether_xp_meters.webp
        UI/modules/hw_aether_xp_boards.webp
        UI/modules/hw_aether_xp_enclosure.webp
        UI/modules/hw_mosaic_xp_top.webp
        UI/modules/hw_mosaic_xp_faceplate.webp
        UI/modules/hw_mosaic_xp_meters.webp
        UI/modules/hw_mosaic_xp_boards.webp
        UI/modules/hw_mosaic_xp_enclosure.webp
        UI/modules/hw_innerspace_xp_top.webp
        UI/modules/hw_innerspace_xp_faceplate.webp
        UI/modules/hw_innerspace_xp_meters.webp
        UI/modules/hw_innerspace_xp_boards.webp
        UI/modules/hw_innerspace_xp_enclosure.webp
        UI/modules/hw_scope_xp_top.webp
        UI/modules/hw_scope_xp_faceplate.webp
        UI/modules/hw_scope_xp_meters.webp
        UI/modules/hw_scope_xp_boards.webp
        UI/modules/hw_scope_xp_enclosure.webp
        UI/modules/hw_stage_right.webp
        UI/modules/hw_stage_scene.webp
        UI/modules/hw_void_front.webp
        UI/modules/hw_void_left.webp
        UI/modules/hw_void_right.webp
        UI/modules/hw_void_scene.webp
    )
endif()

# Auto-detect Avid AAX SDK (drop into aax_sdk/, C:/SDKs/AvidAAXSDK, or set AAX_SDK_PATH)
set(SOLUTION_FORMATS AU VST3 Standalone)
file(GLOB _AAX_NESTED "C:/SDKs/AvidAAXSDK/*/Interfaces/AAX.h")
set(_AAX_NESTED_DIR "")
if(_AAX_NESTED)
    list(GET _AAX_NESTED 0 _FIRST_AAX_H)
    get_filename_component(_AAX_IFACE_DIR "${_FIRST_AAX_H}" DIRECTORY)
    get_filename_component(_AAX_NESTED_DIR "${_AAX_IFACE_DIR}" DIRECTORY)
endif()
set(_AAX_CANDIDATES
    "C:/SDKs/AvidAAXSDK"
    "${_AAX_NESTED_DIR}"
    "${CMAKE_CURRENT_SOURCE_DIR}/aax_sdk"
    "$ENV{AAX_SDK_PATH}"
)
foreach(_AAX_DIR IN LISTS _AAX_CANDIDATES)
    if(_AAX_DIR AND EXISTS "${_AAX_DIR}/Interfaces/AAX.h")
        message(STATUS "[AAX] Found Avid AAX SDK at ${_AAX_DIR} -> AAX targets ENABLED")
        juce_set_aax_sdk_path("${_AAX_DIR}")
        list(APPEND SOLUTION_FORMATS AAX)
        break()
    endif()
endforeach()

# 2. Reusable macro to build any module in The Solution suite (VST3, AU, CLAP, Standalone, + optional AAX)
function(add_solution_module TARGET_NAME PLUGIN_CODE PRODUCT_NAME CLAP_ID)
    string(TOLOWER "${TARGET_NAME}" _lower_target)
    set(_ara FALSE)
    if(SOLUTION_ARA AND (TARGET_NAME STREQUAL "ThePitWall" OR TARGET_NAME STREQUAL "TheCrate"))
        set(_ara TRUE)            # ARA 2 extension on the VST3 / AU (the CLAP and Standalone builds have no ARA)
    endif()
    juce_add_plugin(${TARGET_NAME}
        COMPANY_NAME                "Billet Audio Works"
        COMPANY_COPYRIGHT           "Billet Audio Works"
        BUNDLE_ID                   "com.fastraymedia.thesolution.${_lower_target}"   # fixed: hosts key presets/sessions on it
        IS_SYNTH                    FALSE
        NEEDS_MIDI_INPUT            TRUE
        NEEDS_MIDI_OUTPUT           FALSE
        IS_MIDI_EFFECT              FALSE
        EDITOR_WANTS_KEYBOARD_FOCUS TRUE
        NEEDS_WEB_BROWSER           TRUE
        COPY_PLUGIN_AFTER_BUILD     FALSE
        PLUGIN_MANUFACTURER_CODE    Fstm
        PLUGIN_CODE                 ${PLUGIN_CODE}
        FORMATS                     ${SOLUTION_FORMATS}
        PRODUCT_NAME                "${PRODUCT_NAME}"
        ICON_BIG                    "${CMAKE_CURRENT_SOURCE_DIR}/UI/icon.png"
        ICON_SMALL                  "${CMAKE_CURRENT_SOURCE_DIR}/UI/icon.png"
        IS_ARA_EFFECT               ${_ara}
    )

    clap_juce_extensions_plugin(
        TARGET ${TARGET_NAME}
        CLAP_ID "${CLAP_ID}"
        CLAP_FEATURES "audio-effect" "spatial" "mixing"
    )
    # ARA builds: JUCE puts the ARA library (ARAPlug.cpp ...) only into the VST3 / AU wrappers, but the shared code of an ARA
    # plug-in uses it in every format - so the CLAP wrapper needs it too, or it can't link (MSVC: unresolved ARA::PlugIn::...).
    if(_ara AND TARGET ${TARGET_NAME}_CLAP)
        target_sources(${TARGET_NAME}_CLAP PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}/Source/AraLibraryForClap.cpp")
    endif()

    target_sources(${TARGET_NAME}
        PRIVATE
            Source/ModuleEngines.h
            Source/SolutionProcessor.cpp
            Source/SolutionProcessor.h
            Source/PresetManager.cpp
            Source/PresetManager.h
            Source/RoomCorrection.cpp
            Source/RoomCorrection.h
            Source/MixAssistant.cpp
            Source/MixAssistant.h
            Source/RemoteControl.cpp
            Source/RemoteControl.h
            Source/SystemMonitor.cpp
            Source/SystemMonitor.h
            Source/SpeechInput.cpp
            Source/SpeechInput.h
            Source/HostTransport.cpp
            Source/HostTransport.h
            Source/VoiceHub.h
            Source/VoiceCommands.h
            Source/SolutionEditor.cpp
            Source/SolutionEditor.h
            Source/AraClips.h
            Source/SolutionARA.h
            Source/SolutionARA.cpp
    )

    if(MSVC AND CMAKE_GENERATOR MATCHES "Visual Studio")
        target_compile_options(${TARGET_NAME} PRIVATE /MP)   # Ninja builds parallelise on their own
    endif()

    target_compile_definitions(${TARGET_NAME}
        PUBLIC
            JUCE_WEB_BROWSER=1
            JUCE_USE_WIN_WEBVIEW2_WITH_STATIC_LINKING=1
            JUCE_USE_CURL=0
            JUCE_USE_MP3AUDIOFORMAT=1
            JUCE_VST3_CAN_REPLACE_VST2=0
            JUCE_PLUGINHOST_VST3=1
            JUCE_PLUGINHOST_AU=1
            SOLUTION_LICENSING=$<IF:$<BOOL:${SOLUTION_LICENSING}>,1,0>
            SOLUTION_CEILING_DBFS=-0.5
            SOLUTION_TOOLTIP_DELAY_MS=600
            SOLUTION_BUNDLE_SKINS=${SOLUTION_BUNDLE_SKINS_VAL}
            SOLUTION_MODULE_NAME="${PRODUCT_NAME}"
            SOLUTION_MODULE_ID="${TARGET_NAME}"
    )

    if(WIN32)
        target_link_libraries(${TARGET_NAME} PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}/webview2/build/native/x64/WebView2LoaderStatic.lib")
    endif()

    target_link_libraries(${TARGET_NAME}
        PRIVATE
            SolutionSuiteUI
            RTNeural
            signalsmith-stretch
            juce::juce_audio_utils
            juce::juce_dsp
            juce::juce_osc
            juce::juce_gui_extra
            juce::juce_cryptography
        PUBLIC
            juce::juce_recommended_config_flags
            juce::juce_recommended_warning_flags
    )
endfunction()

# 3. Register all 15 modules (12 core + The Scope master meter + The Crate + The Pit Wall gain staging)
add_solution_module(TheBunker  Bnk1 "The Bunker"  "com.fastraymedia.thesolution.thebunker")
add_solution_module(TheStage   Stg1 "The Stage"   "com.fastraymedia.thesolution.thestage")
add_solution_module(TheLand    Lnd1 "The Land"    "com.fastraymedia.thesolution.theland")
add_solution_module(TheLoft    Lft1 "The Loft"    "com.fastraymedia.thesolution.theloft")
add_solution_module(TheOrbit   Orb1 "The Orbit"   "com.fastraymedia.thesolution.theorbit")
add_solution_module(TheBridge  Brg1 "The Bridge"  "com.fastraymedia.thesolution.thebridge")
add_solution_module(TheVoid    Vod1 "The Void"    "com.fastraymedia.thesolution.thevoid")
add_solution_module(TheAnchor  Anc1 "The Anchor"  "com.fastraymedia.thesolution.theanchor")
add_solution_module(TheAether  Eth1 "The Aether"  "com.fastraymedia.thesolution.theaether")
add_solution_module(TheMosaic  Mos1 "The Mosaic"  "com.fastraymedia.thesolution.themosaic")
add_solution_module(Innerspace Inn1 "Innerspace"  "com.fastraymedia.thesolution.innerspace")
add_solution_module(TheMatrix  Mtx1 "The Matrix"  "com.fastraymedia.thesolution.thematrix")
add_solution_module(TheScope   Scp1 "The Scope"   "com.fastraymedia.thesolution.thescope")
add_solution_module(TheCrate   Crt1 "The Crate"   "com.fastraymedia.thesolution.thecrate")
add_solution_module(ThePitWall Ptw1 "The Pit Wall" "com.fastraymedia.thesolution.thepitwall")

# 3b. The Solution Utility - standalone Diagnostic Utility (system + every Solution plugin in every DAW)
juce_add_gui_app(SolutionUtility
    PRODUCT_NAME      "Solution Utility"
    COMPANY_NAME      "Billet Audio Works"
    BUNDLE_ID         "com.fastraymedia.thesolution.utility"
    NEEDS_WEB_BROWSER TRUE
    ICON_BIG          "${CMAKE_CURRENT_SOURCE_DIR}/UI/icon.png"
    ICON_SMALL        "${CMAKE_CURRENT_SOURCE_DIR}/UI/icon.png")
target_sources(SolutionUtility PRIVATE Source/UtilityApp.cpp Source/SystemMonitor.cpp Source/SystemMonitor.h
    # the DSP Node runs the full engine of every module, headless
    Source/SolutionProcessor.cpp Source/PresetManager.cpp Source/RoomCorrection.cpp Source/MixAssistant.cpp Source/RemoteControl.cpp)
target_compile_definitions(SolutionUtility PRIVATE
    SOLUTION_HEADLESS=1
    JUCE_PLUGINHOST_VST3=1
    JucePlugin_Name="Solution DSP Node"
    SOLUTION_MODULE_NAME="The Stage"
    SOLUTION_MODULE_ID="TheStage"
    SOLUTION_CEILING_DBFS=-0.5
    JUCE_USE_MP3AUDIOFORMAT=1
    JUCE_WEB_BROWSER=1
    JUCE_USE_WIN_WEBVIEW2_WITH_STATIC_LINKING=1
    JUCE_USE_CURL=0
    JUCE_APPLICATION_NAME_STRING="$<TARGET_PROPERTY:SolutionUtility,JUCE_PRODUCT_NAME>"
    JUCE_APPLICATION_VERSION_STRING="$<TARGET_PROPERTY:SolutionUtility,JUCE_VERSION>")
if(WIN32)
    target_link_libraries(SolutionUtility PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}/webview2/build/native/x64/WebView2LoaderStatic.lib")
endif()
target_link_libraries(SolutionUtility PRIVATE
    SolutionSuiteUI
    RTNeural
    signalsmith-stretch
    juce::juce_audio_processors
    juce::juce_audio_formats
    juce::juce_dsp
    juce::juce_osc
    juce::juce_gui_extra
    juce::juce_recommended_config_flags
    juce::juce_recommended_warning_flags)

# 3c. Skin Editor - its own program (ships with the Skins pack installer; every plugin can launch it)
juce_add_binary_data(SkinEditorUI HEADER_NAME "SkinEditorData.h" NAMESPACE SkinEditorData SOURCES SkinEditor/editor.html)
juce_add_gui_app(SkinEditor
    PRODUCT_NAME      "Skin Editor"
    COMPANY_NAME      "Billet Audio Works"
    BUNDLE_ID         "com.fastraymedia.thesolution.skineditor"
    NEEDS_WEB_BROWSER TRUE
    ICON_BIG          "${CMAKE_CURRENT_SOURCE_DIR}/UI/icon.png"
    ICON_SMALL        "${CMAKE_CURRENT_SOURCE_DIR}/UI/icon.png")
target_sources(SkinEditor PRIVATE Source/SkinEditorApp.cpp Source/SkinStore.h)
target_compile_definitions(SkinEditor PRIVATE
    JUCE_WEB_BROWSER=1
    JUCE_USE_WIN_WEBVIEW2_WITH_STATIC_LINKING=1
    JUCE_USE_CURL=0
    JUCE_APPLICATION_NAME_STRING="$<TARGET_PROPERTY:SkinEditor,JUCE_PRODUCT_NAME>"
    JUCE_APPLICATION_VERSION_STRING="$<TARGET_PROPERTY:SkinEditor,JUCE_VERSION>")
if(WIN32)
    target_link_libraries(SkinEditor PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}/webview2/build/native/x64/WebView2LoaderStatic.lib")
endif()
target_link_libraries(SkinEditor PRIVATE SkinEditorUI juce::juce_gui_extra juce::juce_recommended_config_flags juce::juce_recommended_warning_flags)

# 3d. The Pit Wall app - standalone gain staging for files, the Windows right-click menu (-18 / -20 / Custom...)
#     and the watch folder. Plain JUCE window (no web view). Writes into a "Gain staged" folder; originals untouched.
juce_add_gui_app(PitWallApp
    PRODUCT_NAME      "Pit Wall"
    COMPANY_NAME      "Billet Audio Works"
    BUNDLE_ID         "com.fastraymedia.thesolution.pitwallapp"
    ICON_BIG          "${CMAKE_CURRENT_SOURCE_DIR}/UI/icon.png"
    ICON_SMALL        "${CMAKE_CURRENT_SOURCE_DIR}/UI/icon.png")
target_sources(PitWallApp PRIVATE Source/PitWallApp.cpp Source/PitWallFiles.h Source/PitWallCore.h)
target_compile_definitions(PitWallApp PRIVATE
    JUCE_WEB_BROWSER=0
    JUCE_USE_CURL=0
    JUCE_USE_FLAC=1
    JUCE_USE_OGGVORBIS=1
    JUCE_USE_MP3AUDIOFORMAT=1
    JUCE_USE_WINDOWS_MEDIA_FORMAT=1
    JUCE_APPLICATION_NAME_STRING="$<TARGET_PROPERTY:PitWallApp,JUCE_PRODUCT_NAME>"
    JUCE_APPLICATION_VERSION_STRING="$<TARGET_PROPERTY:PitWallApp,JUCE_VERSION>")
target_link_libraries(PitWallApp PRIVATE juce::juce_gui_extra juce::juce_audio_formats juce::juce_dsp juce::juce_recommended_config_flags juce::juce_recommended_warning_flags)

# 4. Automated tests (cmake -B build -DSOLUTION_BUILD_TESTS=ON && cmake --build build --target SuiteTests)
if(SOLUTION_BUILD_TESTS)
    juce_add_console_app(SuiteTests PRODUCT_NAME "SuiteTests")
    target_sources(SuiteTests PRIVATE tests/SuiteTests.cpp Source/SolutionProcessor.cpp Source/PresetManager.cpp Source/RoomCorrection.cpp Source/MixAssistant.cpp Source/RemoteControl.cpp Source/SystemMonitor.cpp)
    target_compile_definitions(SuiteTests PRIVATE
        SOLUTION_HEADLESS=1
        JUCE_PLUGINHOST_VST3=1
        JucePlugin_Name="SuiteTests"
        SOLUTION_MODULE_NAME="The Stage"
        SOLUTION_MODULE_ID="TheStage"
        SOLUTION_CEILING_DBFS=-0.5
        JUCE_USE_CURL=0
        JUCE_USE_MP3AUDIOFORMAT=1
        JUCE_WEB_BROWSER=0)
    target_link_libraries(SuiteTests PRIVATE
        RTNeural
        signalsmith-stretch
        juce::juce_audio_processors
        juce::juce_audio_formats
        juce::juce_dsp
        juce::juce_osc
        juce::juce_cryptography
        juce::juce_recommended_config_flags)

    # ARA end to end: a small ARA host loads the real ARA builds of The Pit Wall and The Crate (tests/AraHostCheck.cpp)
    if(SOLUTION_ARA)
        juce_add_console_app(AraHostCheck PRODUCT_NAME "AraHostCheck")
        target_sources(AraHostCheck PRIVATE tests/AraHostCheck.cpp)
        target_compile_definitions(AraHostCheck PRIVATE JUCE_PLUGINHOST_VST3=1 JUCE_PLUGINHOST_ARA=1 JUCE_MODAL_LOOPS_PERMITTED=1 JUCE_USE_CURL=0 JUCE_WEB_BROWSER=0)
        target_link_libraries(AraHostCheck PRIVATE juce::juce_audio_processors juce::juce_audio_formats juce::juce_recommended_config_flags)
    endif()
endif()
