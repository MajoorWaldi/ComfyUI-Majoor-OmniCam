// Director top toolbar: four dropdown tabs plus the always-visible output row.
//
// Each tab is a <details class="toolbar-menu">, which is what closeMenus() and
// the outside-click handler in event-bindings/editor-global.js key off.

import { t } from "../i18n.js";

function fileTab() {
  return `
    <details class="toolbar-menu" data-menu="file"><summary><i class="pi pi-folder"></i> ${t("Scene")} <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${t("Scene Library")}</div>
      <button data-act="scene-new"><i class="pi pi-file"></i> ${t("New Scene")}</button>
      <button data-act="scene-open"><i class="pi pi-folder-open"></i> ${t("Open Scene…")}</button>
      <button data-act="scene-save" class="primary"><i class="pi pi-save"></i> ${t("Save Scene")}</button>
      <div class="menu-divider"></div>
      <button data-act="scene-reset"><i class="pi pi-undo"></i> ${t("Reset Scene")}</button>
      <span class="hint">${t("Reset reverts to the last saved or opened scene.")}</span>
      <div class="menu-divider"></div>
      <div class="menu-title">${t("Stills")}</div>
      <button data-act="storyboard" title="${t("A sheet with the first, last and key frames plus a top-down plan, saved as PNG")}"><i class="pi pi-table"></i> ${t("Storyboard Sheet")}</button>
      <button data-act="first-last-frames" title="${t("Saves both frames to the ComfyUI input folder, ready for Load Image and first/last-frame models")}"><i class="pi pi-images"></i> ${t("First & Last Frames")}</button>
    </div></details>`;
}

function sceneTab() {
  return `
    <details class="toolbar-menu" data-menu="scene"><summary><i class="pi pi-box"></i> ${t("Viewport")} <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${t("Upstream Sync & Imports")}</div>
      <button data-act="sync-inputs" class="primary"><i class="pi pi-sync"></i> ${t("Sync Upstream Inputs")}</button>
      <div class="menu-grid">
        <button data-act="load-card"><i class="pi pi-image"></i> ${t("Set Subject Card")}</button>
        <button data-act="add-card"><i class="pi pi-images"></i> ${t("Add Media Card")}</button>
        <button data-act="load-model"><i class="pi pi-box"></i> ${t("Import 3D Scene")}</button>
        <button data-act="load-audio"><i class="pi pi-volume-up"></i> ${t("Load Audio Track")}</button>
      </div>
      <span class="hint">${t("GLB, OBJ, FBX, STL, PLY. Audio WAV/MP3/OGG.")}</span>
      <div class="menu-divider"></div>
      <div class="menu-pack">
        <div class="menu-pack-header"><span>${t("Objects & Primitives")}</span><span class="menu-pack-badge">7</span></div>
        <div class="menu-grid">
          <button data-object-type="cube"><i class="pi pi-stop"></i> ${t("Cube")}</button>
          <button data-object-type="sphere"><i class="pi pi-circle"></i> ${t("Sphere")}</button>
          <button data-object-type="cylinder"><i class="pi pi-database"></i> ${t("Cylinder")}</button>
          <button data-object-type="torus"><i class="pi pi-circle"></i> ${t("Torus")}</button>
          <button data-object-type="card"><i class="pi pi-image"></i> ${t("Card")}</button>
          <button data-object-type="human"><i class="pi pi-user"></i> ${t("Human Proxy")}</button>
          <button data-object-type="null" class="span-2"><i class="pi pi-plus"></i> ${t("Null Locator")}</button>
        </div>
      </div>
      <div class="menu-section" data-density-min="animation">
        <div class="menu-divider"></div><div class="menu-title">${t("Camera Interchange")}</div>
        <button data-act="import-camera"><i class="pi pi-download"></i> ${t("Import Camera…")}</button>
        <span class="hint">${t("glTF, GLB, FBX, .chan or an OmniCam JSON track.")}</span>
        <label>${t("Export format")} <select data-role="export-format"></select></label>
        <button data-act="export-camera"><i class="pi pi-upload"></i> ${t("Export Camera")}</button>
        <span class="hint" data-role="export-note"></span>
        <input data-role="camera-file" type="file" accept=".gltf,.glb,.fbx,.chan,.json" hidden>
      </div>
      <div class="menu-section" data-density-min="advanced">
        <div class="menu-divider"></div>
        <div class="menu-pack">
          <div class="menu-pack-header"><span>${t("Blocking Scene Sets (Parallax / Occlusion)")}</span><span class="menu-pack-badge">5</span></div>
          <div class="menu-grid">
            <button data-blocking-scene="foreground_reveal" title="${t("Foreground pillar sweep reveal")}">${t("FG Reveal")}</button>
            <button data-blocking-scene="doorway_pass" title="${t("Push-in through doorway opening")}">${t("Doorway Pass")}</button>
            <button data-blocking-scene="over_the_shoulder" title="${t("Over the shoulder frame")}">${t("OTS Frame")}</button>
            <button data-blocking-scene="perspective_corridor" title="${t("Perspective depth colonnade")}">${t("Corridor")}</button>
            <button data-blocking-scene="tabletop_orbit" class="span-2" title="${t("Product pedestal 360 orbit")}">${t("Tabletop 360° Orbit")}</button>
          </div>
        </div>
      </div>
    </div></details>`;
}

function camerasTab() {
  return `
    <details class="toolbar-menu" data-menu="camera"><summary><i class="pi pi-video"></i> <span data-role="camera-summary">${t("Cameras")}</span> <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${t("Animated cameras")}</div>
      <div class="camera-menu-list" data-role="camera-menu-list"></div>
      <button data-act="add-camera"><i class="pi pi-plus"></i> ${t("Add Camera")}</button>
      <div class="menu-divider"></div><div class="menu-title">${t("Targeting")}</div>
      <button data-act="aim-at-object" class="primary"><i class="pi pi-compass"></i> ${t("Aim at Target Subject")}</button>
      <button data-act="focus-target"><i class="pi pi-expand"></i> ${t("Frame Camera Target")}</button>
      <div class="menu-title">${t("Shot Size")}</div>
      <div class="menu-grid" title="${t("Moves the camera so the selected object, or the subject, fills the frame at this size. Direction and lens are kept.")}">
        <button data-shot="extreme_close_up">${t("Extreme Close-Up")}</button>
        <button data-shot="close_up">${t("Close-Up")}</button>
        <button data-shot="medium_close_up">${t("Medium Close-Up")}</button>
        <button data-shot="medium_shot">${t("Medium Shot")}</button>
        <button data-shot="medium_long_shot">${t("Medium Long Shot")}</button>
        <button data-shot="full_shot">${t("Full Shot")}</button>
        <button data-shot="wide_shot">${t("Wide Shot")}</button>
        <button data-shot="extreme_wide_shot">${t("Extreme Wide Shot")}</button>
      </div>
      <div class="menu-section" data-density-min="animation">
        <div class="menu-grid">
          <button data-act="bake-aim-keys"><i class="pi pi-check-square"></i> ${t("Bake")}</button>
          <button data-act="bake-aim-per-frame" title="${t("One camera key per frame, so an exported track matches the viewport exactly")}"><i class="pi pi-list-check"></i> ${t("Bake Per Frame")}</button>
        </div>
      </div>
      <div class="menu-divider"></div>
      <div class="menu-pack">
        <div class="menu-pack-header"><span>${t("Motion Presets & Shake")}</span><span class="menu-pack-badge">9</span></div>
        <div class="menu-title" style="margin-top:2px">${t("Camera Path Presets")}</div>
        <div class="menu-grid">
          <button data-preset="orbit_360">${t("Orbit 360°")}</button>
          <button data-preset="push_in">${t("Push In")}</button>
          <button data-preset="pull_out">${t("Pull Out")}</button>
          <button data-preset="dolly_zoom">${t("Dolly Zoom (Vertigo)")}</button>
        </div>
        <div class="menu-title" style="margin-top:5px">${t("Camera Shake")}</div>
        <div class="menu-grid">
          <button data-shake="handheld">${t("Handheld")}</button>
          <button data-shake="subtle">${t("Subtle")}</button>
          <button data-shake="handheld_subtle">${t("Handheld Shake")}</button>
          <button data-shake="turbulence">${t("Turbulence Shake")}</button>
          <button data-shake="crash" class="span-2">${t("Crash")}</button>
        </div>
      </div>
      <div class="menu-divider"></div>
      <label>${t("New key interpolation")} <select data-role="interp">
        <option value="ease">${t("Ease")}</option><option value="smooth">${t("Smooth")}</option>
        <option value="bezier">${t("Bezier")}</option><option value="linear">${t("Linear")}</option>
        <option value="ease_in">${t("Ease In")}</option><option value="ease_out">${t("Ease Out")}</option>
      </select></label>
      <button data-act="reset-camera"><i class="pi pi-refresh"></i> ${t("Reset Camera")}</button>
    </div></details>`;
}

function viewTab() {
  return `
    <details class="toolbar-menu" data-menu="view"><summary><i class="pi pi-compass"></i> ${t("View")} <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${t("Navigation & Selection")}</div>
      <label title="${t("Middle drag orbits, Shift+middle pans, Ctrl+middle dollies -- no Alt needed anywhere. Alt+left/middle/right are aliases for orbit/pan/dolly; with no middle button, Ctrl+drag over empty space orbits and Ctrl+Shift+drag pans. Maya vs Blender only decides whether Alt+right dollies (Maya) or does nothing (Blender). Simple is mouse-only: left drag orbits, right drag pans, wheel zooms -- no modifiers, no middle button, no viewport marquee or right-click menu.")}">${t("Navigation profile")} <select data-role="navigation-profile"><option value="maya">Maya</option><option value="blender">Blender</option><option value="simple">${t("Simple")}</option></select></label>
      <div class="menu-section" data-density-min="advanced">
        <label>${t("Select mode")} <select data-role="select-mode">
          <option value="object" selected>${t("Object (4)")}</option>
          <option value="vertex">${t("Vertex (1)")}</option>
          <option value="edge">${t("Edge (2)")}</option>
          <option value="face">${t("Face (3)")}</option>
        </select></label>
        <label title="${t("Applies to Move only. Scale and Rotate always use the object's own axes, as Maya's manipulators do: a size triple and an XYZ euler only exist in the object's own frame, so a world-axis scale would shear it and a world-axis rotation cannot be expressed at all.")}">${t("Transform space")} <select data-role="gizmo-space"><option value="world">${t("World")}</option><option value="local">${t("Local")}</option></select></label>
        <label>${t("Spatial snapping")} <select data-role="spatial-snap-mode"><option value="none">${t("No Snap")}</option><option value="grid">${t("Grid")}</option><option value="vertex">${t("Vertex")}</option></select></label>
        <label>${t("Spatial grid size")} <input data-role="spatial-grid-size" type="number" min="0.01" max="100" step="0.01" value="0.5"></label>
      </div>
      <label>${t("Move speed")} <input data-role="speed" type="number" min="0.05" max="5" step="0.05" value="1"></label>
      <div class="menu-divider"></div><div class="menu-title">${t("Proxy Reference")}</div>
      <label>${t("Point density")} <select data-role="point-density">
        <option value="none">${t("None (0)")}</option><option value="sparse">${t("Sparse (300)")}</option>
        <option value="balanced" selected>${t("Balanced (800)")}</option><option value="dense">${t("Dense (1800)")}</option>
        <option value="ultra">${t("Ultra (3500)")}</option>
      </select></label>
      <label>${t("Point spread")} <select data-role="point-spread">
        <option value="all_views" selected>${t("All Views (Full 3D)")}</option>
        <option value="ground_focus">${t("Ground + Low Angle")}</option>
        <option value="dome">${t("Spherical Dome")}</option>
      </select></label>
      <label>${t("Point color")} <input data-role="point-color" type="color" value="#cbd5e1"></label>
      <label>${t("Card fit")} <select data-role="card-fit"><option value="contain">${t("Fit")}</option><option value="cover">${t("Fill")}</option><option value="stretch">${t("Stretch")}</option></select></label>
      <label>${t("Interface")} <select data-role="ui-density"><option value="basic">${t("Basic")}</option><option value="animation">${t("Animation")}</option><option value="advanced" selected>${t("Advanced")}</option></select></label>
      <div class="menu-divider"></div>
      <button data-act="reset-layout" title="${t("Restore every resizable panel to its default size")}"><i class="pi pi-table"></i> ${t("Reset Layout")}</button>
    </div></details>`;
}

function displayTab() {
  return `
    <details class="toolbar-menu" data-menu="display"><summary><i class="pi pi-eye"></i> ${t("Display")} <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${t("Composition Guides & Mini-Map")}</div>
      <label><span>${t("Rule of Thirds")}</span><input data-role="guides" type="checkbox" checked></label>
      <div class="menu-section" data-density-min="advanced">
        <label><span>${t("2D Radar Mini-Map")}</span><input data-role="show-radar" type="checkbox"></label>
      </div>
      <label><span>${t("Safe Areas (90%/80%)")}</span><input data-role="safe-areas" type="checkbox"></label>
      <div class="menu-section" data-density-min="animation">
        <label title="${t("Mask the viewport down to the node's output width x height")}"><span>${t("Resolution Gate")}</span><input data-role="resolution-gate" type="checkbox"></label>
        <label>${t("Aspect Ratio")} <select data-role="aspect-ratio">
          <option value="auto">${t("Auto (node output)")}</option><option value="16:9">16:9</option><option value="4:3">4:3</option>
          <option value="1:1">1:1</option><option value="9:16">9:16</option><option value="2.39:1">2.39:1</option>
        </select></label>
      </div>
      <div class="menu-divider"></div><div class="menu-title">${t("Scene Display")}</div>
      <label><span>${t("Floor Grid")}</span><input data-role="show-grid" type="checkbox" checked></label>
      <label><span>${t("Camera Paths")}</span><input data-role="show-camera-paths" type="checkbox" checked></label>
      <label><span>${t("Camera Gizmos (body / frustum)")}</span><input data-role="show-camera-gizmos" type="checkbox" checked></label>
      <label><span>${t("Look-At Targets")}</span><input data-role="show-look-at" type="checkbox" checked></label>
      <label><span>${t("Helper Axes (nulls)")}</span><input data-role="show-helper-axes" type="checkbox" checked></label>
      <label><span>${t("Keep the grid in the playblast")}</span><input data-role="playblast-grid" type="checkbox"></label>
      <label><span>${t("Burn labels / annotations into the playblast")}</span><input data-role="playblast-labels" type="checkbox"></label>
      <label>${t("Reconstruction Appearance")} <select data-role="reconstruction-appearance">
        <option value="neutral">${t("Neutral")}</option>
        <option value="source_texture">${t("Source Texture")}</option>
      </select></label>
      <div class="menu-section" data-density-min="advanced">
        <label title="${t("Resolution of the recorded playblast video")}">${t("Playblast Resolution")} <select data-role="playblast-resolution">
          <option value="viewport">${t("Viewport (fast)")}</option>
          <option value="half">${t("½ x node output")}</option>
          <option value="output">${t("Match node output")}</option>
          <option value="double">${t("2x node output (sharp)")}</option>
        </select></label>
      </div>
      <div class="menu-section" data-density-min="advanced">
        <label><span>${t("Wireframe / Edges")}</span><input data-role="show-wireframe" type="checkbox"></label>
        <label><span>${t("Mesh Vertices")}</span><input data-role="show-vertices" type="checkbox"></label>
        <label><span>${t("Backface Culling")}</span><input data-role="backface-culling" type="checkbox"></label>
        <label><span>${t("Burn-in Data")}</span><input data-role="burn-in" type="checkbox"></label>
        <label><span>${t("Speed Map")}</span><input data-role="speed-heatmap" type="checkbox"></label>
      </div>
      <div class="menu-divider"></div><div class="menu-title">${t("Environment & Background")}</div>
      <label>${t("BG Color")} <input data-role="viewport-bg-color" type="color" value="#121212"></label>
      <button data-act="reset-bg-color" title="${t("Restore the studio sky")}"><i class="pi pi-undo"></i> ${t("Reset BG Color")}</button>
      <div class="menu-row" data-density-min="advanced">
        <button data-act="upload-viewport-bg"><i class="pi pi-image"></i> ${t("BG Image")}</button>
        <button data-act="upload-viewport-bg-seq"><i class="pi pi-images"></i> ${t("BG Sequence")}</button>
        <button data-act="clear-viewport-bg" class="icon-button" title="${t("Clear Background")}"><i class="pi pi-trash"></i></button>
      </div>
      <div class="menu-divider"></div><div class="menu-title">${t("Previews")}</div>
      <label>${t("Layout")} <select data-role="preview-layout">
        <option value="auto">${t("Auto strip")}</option><option value="1">${t("Single")}</option>
        <option value="2">${t("Side by side")}</option><option value="4">${t("Quad")}</option>
      </select></label>
    </div></details>`;
}

export function toolbarMarkup() {
  return `
    <div class="top">
      <button class="icon-button oc-drawer-toggle" data-act="toggle-scene-panel" title="${t("Outliner")}" aria-pressed="false"><i class="pi pi-bars"></i></button>
      <div class="oc-dcc-menubar">
        ${fileTab()}
        ${sceneTab()}
        ${camerasTab()}
        ${viewTab()}
        ${displayTab()}
      </div>
      <input data-role="file" type="file" accept="image/*,video/*" hidden>
      <input data-role="model-file" type="file" accept=".glb,.obj,.fbx,.stl,.ply" hidden>
      <input data-role="audio-file" type="file" accept="audio/*,.wav,.mp3,.ogg,.flac" hidden>
      <input data-role="viewport-bg-file" type="file" accept="image/*" hidden>
      <input data-role="viewport-bg-seq-file" type="file" accept="image/*" multiple hidden>
      <span class="oc-toolbar-spacer"></span>
      <div class="oc-shelf-modes">
        <select class="oc-render-mode" data-role="mode" title="${t("Proxy / Shading Mode: Visual conditioning reference for generative video models and scene staging")}">
          <optgroup label="${t("AI Video Reference")}">
            <option value="omni_ref">${t("Omni Ref (Card + Grid + Depth)")}</option>
            <option value="card_grid">${t("Card + Grid (Clean Reference)")}</option>
            <option value="point_field">${t("Point Field (Wan ATI Trajectories)")}</option>
          </optgroup>
          <optgroup label="${t("Layout & Geometry")}">
            <option value="graybox">${t("Clay Blockout (Neutral Massing)")}</option>
            <option value="wireframe">${t("Wireframe (Mesh Structure)")}</option>
            <option value="grid">${t("Grid Only (Camera Motion)")}</option>
          </optgroup>
          <optgroup label="${t("Presentation")}">
            <option value="beauty">${t("Beauty (Studio Lit)")}</option>
          </optgroup>
        </select>
        <button class="icon-button oc-strip-toggle" data-act="toggle-camera-view" title="${t("Toggle Camera Previews Strip")}"><i class="pi pi-video"></i></button>
        <button class="icon-button oc-drawer-toggle" data-act="toggle-inspector-panel" title="${t("Inspector")}" aria-pressed="false"><i class="pi pi-sliders-h"></i></button>
      </div>
      <select class="oc-guide-capture-style" data-role="guide-capture-style" title="${t("Guide Capture Style: the material/lighting recipe recorded into the playblast, independent of Proxy mode")}">
        <option value="auto">${t("Guide: Auto")}</option>
        <option value="motion_proxy">${t("Guide: Motion Proxy")}</option>
        <option value="clay">${t("Guide: Clay")}</option>
        <option value="depth_rich">${t("Guide: Depth Rich")}</option>
        <option value="depth_map">${t("Guide: Depth Pass")}</option>
        <option value="normal_map">${t("Guide: Normal Pass")}</option>
      </select>
      <button class="oc-playblast" data-act="record" title="${t("Record proxy playblast")}"><span class="oc-playblast-dot"></span>${t("Playblast")}</button>
    </div>`;
}
