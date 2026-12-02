/* ==========================================================================
   CATEGORIZED PORTFOLIO WORKS & TAXONOMY (Multi-Tag Filtering)
   Every entry is grounded in verified shipped work, Sketchfab, GitHub & CV.
   ========================================================================== */

export const WORK_CATEGORIES = [
  {
    id: 'all',
    label: 'All Works',
    shortLabel: 'ALL WORKS',
    tagVariant: 'spec-tag',
    description:
      'Complete multi-disciplinary catalog spanning Virtual Production, 3D Scanning, 3D Modelling, AR/VR/XR, Games, ArchViz & 360° Tours, and Simulations.',
  },
  {
    id: 'virtual-production',
    label: 'Virtual Production',
    shortLabel: 'VIRTUAL PRODUCTION',
    tagVariant: 'spec-tag--orange',
    description:
      'Live Unreal Engine broadcast studio sets, GrandMA2 DMX512 & MIDI lighting sync, virtual camera tracking, and commercial TV stages.',
  },
  {
    id: '3d-scanning',
    label: '3D Scanning',
    shortLabel: '3D SCANNING',
    tagVariant: 'spec-tag--mint',
    description:
      'DJI aerial & terrestrial photogrammetry, Agisoft Metashape / RealityCapture pipelines, ZBrush cleanup, and millimeter-accurate digital twins.',
  },
  {
    id: '3d-modelling',
    label: '3D Modelling',
    shortLabel: '3D MODELLING',
    tagVariant: 'spec-tag--yellow',
    description:
      'Hard-surface mechanical assemblies, game-ready PBR props, sculptural furniture, and strict draw-call / polygon-budgeted real-time assets.',
  },
  {
    id: 'xr-ar-vr',
    label: 'AR / VR / XR',
    shortLabel: 'AR / VR / XR',
    tagVariant: 'spec-tag--green',
    description:
      'Clinical medical AR (VirtuED), live motorsport WebGL/AR telemetry (GridSide), spatial WebAR commerce (ISHO), and Android XR spatial UI tooling.',
  },
  {
    id: 'games',
    label: 'Games & UEFN',
    shortLabel: 'GAMES & UEFN',
    tagVariant: 'spec-tag--coral',
    description:
      'Published UEFN multiplayer worlds (Fortnite: Temporal Nexus), promotional VR brand games, and interactive real-time level environments.',
  },
  {
    id: 'archviz-360',
    label: 'ArchViz & 360°',
    shortLabel: 'ARCHVIZ & 360°',
    tagVariant: 'spec-tag',
    description:
      'Real-time Unity & Unreal Engine architectural visualization, VR interior demos (VR-Cafe13), and interactive 3DVista / Matterport 360° facility tours.',
  },
  {
    id: 'simulation-tools',
    label: 'Simulation & Tools',
    shortLabel: 'SIMULATION & TOOLS',
    tagVariant: 'spec-tag--yellow',
    description:
      'UE5 physics-driven accident reconstructions, real-time telemetry shaders, DMX/MIDI hardware integration, and Unity Editor XR plugins.',
  },
];

export const WORK_CATEGORY_MAP = Object.fromEntries(
  WORK_CATEGORIES.map((cat) => [cat.id, cat])
);

export const FLAGSHIP_WORKS = [
  {
    id: 'vp-showreel',
    code: 'WRK-01 // BROADCAST',
    badge: 'UE4/5 + GRANDMA2 DMX',
    badgeVariant: 'spec-tag--orange',
    categories: ['virtual-production', 'simulation-tools'],
    title: 'Broadcast Virtual Production Stages',
    org: 'ECube Entertainment',
    subtitle: 'Live Television Stages & DMX512 Lighting Sync Showreel',
    description:
      'Designed, Blueprinted, and operated live Unreal Engine virtual broadcast sets synchronized with physical GrandMA2 DMX512 consoles, MIDI controllers, and tracked cameras for Suzuki, Oppo, bKash, BAT, and Grameenphone.',
    image: 'https://img.youtube.com/vi/mrB5RkfkGSI/hqdefault.jpg',
    imageAlt: 'Sharif Ul Abedin Virtual Production Showreel broadcast frame',
    stack: ['Unreal Engine', 'GrandMA2 DMX', 'MIDI Sync', 'Live Chroma Key'],
    primaryUrl: 'https://youtu.be/mrB5RkfkGSI',
    primaryLabel: 'YouTube Showreel ↗',
    youtubeEmbedId: 'mrB5RkfkGSI',
  },
  {
    id: 'gridside',
    code: 'WRK-02 // 2026 LIVE',
    badge: 'LIVE PLATFORM',
    badgeVariant: 'spec-tag--orange',
    categories: ['xr-ar-vr', 'simulation-tools'],
    title: 'GridSide',
    org: 'TulipTech Ltd',
    subtitle: 'Real-Time 3D Motorsport Circuit & Telemetry Platform',
    description:
      'Spearheaded WebGL 3D circuit architecture streaming live motorsport telemetry coordinates, sector splits, and vehicle trajectories at sub-second latency while holding a strict 60+ FPS browser budget.',
    image: '/images/gridside-spec.jpg',
    imageAlt: 'GridSide isometric Grand Prix circuit CAD telemetry diagram',
    stack: ['WebGL / Three.js', 'Live Telemetry', '60+ FPS Shaders', 'Spatial UI'],
    primaryUrl: 'https://gridside.live/',
    primaryLabel: 'Launch GridSide.live ↗',
  },
  {
    id: 'virtued',
    code: 'WRK-03 // FINALIST',
    badge: 'NATIONAL FINALIST',
    badgeVariant: 'spec-tag--yellow',
    categories: ['xr-ar-vr', '3d-modelling'],
    title: 'VirtuED Medical AR',
    org: 'VirtueCareBD.ai • Labaid Group',
    subtitle: 'MBBS Curriculum Augmented Reality Anatomy Platform',
    description:
      'Led technical art and real-time 3D development for Bangladesh’s MBBS curriculum AR anatomy app. Validated surgical organ and skeletal meshes directly with Labaid Cancer Hospital specialists for mobile AR.',
    image: '/images/virtued-spec.jpg',
    imageAlt: 'VirtuED thoracic anatomical CAD wireframe cross-section',
    stack: ['Unity C#', 'ARCore / ARKit', 'Surgical 3D', 'Mobile Optimization'],
    primaryUrl: 'https://play.google.com/store/apps/details?id=com.Virtucarebd.VirtuED&hl=en',
    primaryLabel: 'View on Google Play ↗',
  },
  {
    id: 'heritage-photogrammetry',
    code: 'WRK-04 // 3D SCANNING',
    badge: '6 VERIFIED SCANS',
    badgeVariant: 'spec-tag--mint',
    categories: ['3d-scanning', 'archviz-360'],
    title: 'Dhaka Heritage & Campus 3D Scans',
    org: 'Sketchfab Archive • Dreamerz Lab',
    subtitle: 'DJI Aerial & Terrestrial Photogrammetry Digital Twins',
    description:
      'Captured and reconstructed Dhaka’s Old Central Jail, Padma Cell Block, Four National Leaders Residence, TUIT Campus, CIDP Building, and sub-9K culinary AR food scans via Metashape, RealityCapture, and ZBrush.',
    image:
      'https://media.sketchfab.com/models/c5563af0c0234e69b9c17142ee991266/thumbnails/7ad9629cab7d4f74864c35f420d6fa43/8ba71cc6b1ad40cb837ff3b87c209731.jpeg',
    imageAlt: 'Old Central Jail Dhaka aerial 3D photogrammetry scan preview',
    stack: ['Agisoft Metashape', 'RealityCapture', 'DJI Aerial', 'ZBrush Cleanup'],
    primaryUrl: 'https://sketchfab.com/sharifulabedin/models',
    primaryLabel: 'Sketchfab Scans ↗',
    sketchfabUid: 'c5563af0c0234e69b9c17142ee991266',
    sketchfabLabel: 'INSPECT 3D SCAN ↑',
  },
  {
    id: 'hard-surface-props',
    code: 'WRK-05 // 3D MODELLING',
    badge: 'PBR & HARD-SURFACE',
    badgeVariant: 'spec-tag--yellow',
    categories: ['3d-modelling', 'games'],
    title: 'Hard-Surface & Game-Ready 3D Assets',
    org: 'Sketchfab & Commercial CGI',
    subtitle: 'Mechanical Assemblies, Hero Props & Sculptural Furniture',
    description:
      'Production-ready 3D models engineered with clean topology, baked bevel normals, and metallic/roughness PBR atlases—spanning the ML_804 mechanical assembly, Horse-Drawn Carriage, Antler Sculptural Table, and Airports Council Int. 3D scene.',
    image:
      'https://media.sketchfab.com/models/b5fa7161fa744df6ab786309830bd897/thumbnails/74a71e7a0bd34bb796d6a32338f2f939/64a2a2799adb4641b4cb44893b3675ac.jpeg',
    imageAlt: 'ML_804 industrial mechanical hard-surface 3D model render',
    stack: ['Blender & Maya', 'Substance 3D Painter', 'Marmoset Baking', 'LOD Budgets'],
    primaryUrl:
      'https://sketchfab.com/3d-models/none-b5fa7161fa744df6ab786309830bd897',
    primaryLabel: 'Open on Sketchfab ↗',
    sketchfabUid: 'b5fa7161fa744df6ab786309830bd897',
    sketchfabLabel: 'INSPECT 3D MESH ↑',
  },
  {
    id: 'temporal-nexus',
    code: 'WRK-06 // UEFN',
    badge: 'ISLAND: 0777-5488-9071',
    badgeVariant: 'spec-tag--coral',
    categories: ['games', '3d-modelling'],
    title: 'Fortnite: Temporal Nexus',
    org: 'Dreamerz Lab Ltd.',
    subtitle: 'UEFN Co-op Multi-Era Adventure World',
    description:
      'Constructed multi-era architectural environments, custom modular PBR props, interactive time-portal shaders, and baked lighting budgets inside Unreal Editor for Fortnite (UEFN).',
    image: '/images/temporal-nexus-spec.jpg',
    imageAlt:
      'Fortnite: Temporal Nexus UEFN gameplay screenshot showing aerial parkour course over water',
    stack: ['UEFN', 'Unreal Engine 5', 'Modular Env Art', 'Verse / Logic'],
    primaryUrl: 'https://www.fortnite.com/@dreamerzlab/0777-5488-9071',
    primaryLabel: 'Open Fortnite Island ↗',
  },
  {
    id: 'isho-ar',
    code: 'WRK-07 // SPATIAL AR',
    badge: 'COMMERCE WEBAR',
    badgeVariant: 'spec-tag--green',
    categories: ['xr-ar-vr', '3d-modelling', 'archviz-360', 'games'],
    title: 'ISHO Spatial WebAR & ArchViz',
    org: 'Dekko Isho Group (ISHO)',
    subtitle: '“Try Before You Buy” Furniture Configurator & VR Campaigns',
    description:
      'Engineered real-scale PBR furniture assets (<20K tris) for mobile browser WebAR room placement alongside photorealistic Unity/UE ArchViz environments and promotional VR campaign games.',
    image: '/images/isho-studio.jpg',
    imageAlt: 'Dekko ISHO studio furniture setup photographed in Dhaka',
    stack: ['WebAR', 'Substance 3D Painter', 'glTF / USDZ', 'Unity & UE ArchViz'],
    primaryUrl: 'https://www.isho.com/ideas/try-before-you-buy-with-ar',
    primaryLabel: 'Explore ISHO AR ↗',
    sketchfabUid: 'e5892344309c4274a478f260bdb50994',
    sketchfabLabel: 'INSPECT CHAIR 3D ↑',
  },
  {
    id: 'android-xr-ui-builder',
    code: 'WRK-08 // XR TOOLING',
    badge: 'UNITY 6 PLUGIN',
    badgeVariant: 'spec-tag--green',
    categories: ['xr-ar-vr', 'simulation-tools'],
    title: 'Android XR UI Builder',
    org: 'Open Source • GitHub',
    subtitle: 'Unity 6 LTS Spatial Material Design 3 Editor Toolkit',
    description:
      'Authored an open-source Unity 6 LTS Editor plugin for generating Android XR World Space uGUI interfaces with Material Design 3 components, brand-driven theming, and official spatial ergonomics compliance.',
    image: '/images/android-xr-spec.jpg',
    imageAlt: 'Android XR curved spatial UI panels isometric CAD blueprint',
    stack: ['Unity 6 LTS', 'C# Editor API', 'Android XR', 'Material Design 3'],
    primaryUrl: 'https://github.com/sharifulabedin/android-xr-ui-builder',
    primaryLabel: 'View on GitHub ↗',
  },
  {
    id: 'vr-cafe13-tours',
    code: 'WRK-09 // ARCHVIZ & 360°',
    badge: 'VR + 360° TOURS',
    badgeVariant: 'spec-tag',
    categories: ['archviz-360', 'xr-ar-vr'],
    title: 'VR-Cafe13 & Interactive 360° Tours',
    org: 'GitHub • Labaid Group • Dreamerz Lab',
    subtitle: 'Real-Time VR Café ArchViz, PAWSITIVE Pet Care & Matterport Tours',
    description:
      'Delivered real-time VR architectural visualization (VR-Cafe13) alongside high-resolution 360° interactive virtual facility tours for PAWSITIVE Pet Care (Labaid Group) and commercial spaces using 3DVista and Matterport.',
    image: '/images/archviz-360-spec.jpg',
    imageAlt: 'Isometric cafe cutaway architectural visualization and 360 panorama blueprint',
    stack: ['VR ArchViz', '3DVista', 'Matterport', 'Real-Time Lighting'],
    primaryUrl: 'https://github.com/sharifulabedin/VR-Cafe13',
    primaryLabel: 'VR-Cafe13 Repo ↗',
  },
  {
    id: 'behance-archive',
    code: 'WRK-10 // ARCHIVE',
    badge: 'UE5 FORENSICS & CGI',
    badgeVariant: 'spec-tag--orange',
    categories: ['simulation-tools', '3d-scanning', '3d-modelling', 'virtual-production'],
    title: 'UE5 Accident Forensics & CGI Archive',
    org: 'Behance Technical Gallery',
    subtitle: 'Physics Reconstructions, Virtual Stage Blueprints & Scan Renders',
    description:
      'Full visual archive spanning physics-accurate Unreal Engine 5 road accident reconstruction simulations, virtual production stage setups, aerial heritage photogrammetry plates, and commercial CGI renders.',
    image: '/images/og-cover.jpg',
    imageAlt: 'Virtual production and technical CGI blueprint plate',
    stack: ['UE5 Physics', 'Photogrammetry', 'ZBrush', 'Marmoset Toolbag'],
    primaryUrl: 'https://www.behance.net/sharifulabedin',
    primaryLabel: 'Browse Behance Archive ↗',
  },
];
