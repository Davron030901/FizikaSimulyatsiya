// apps/web/public/lab3d/vendor/three.min.js shu ro'yxatdan yig'iladi: faqat ishlatiladigan qismlar, bitta fayl, internetsiz.
// Sahnaga yangi THREE.* klassi kerak bo'lsa, uni shu yerga qo'shib, alohida papkada qayta yig'ing:
//   npm install three@0.180.0 esbuild@0.28.2
//   npx esbuild three-entry.mjs --bundle --minify --format=iife --global-name=THREE --legal-comments=inline --outfile=three.min.js
export {
  Group, Vector2, Vector3, Matrix4, Box3, Quaternion, Color, MathUtils,
  Mesh, Sprite, Line, LineSegments, InstancedMesh, BufferGeometry, BufferAttribute, DynamicDrawUsage,
  MeshStandardMaterial, MeshBasicMaterial, LineBasicMaterial, SpriteMaterial, CanvasTexture,
  SRGBColorSpace, DoubleSide, FrontSide, BackSide, ACESFilmicToneMapping, NeutralToneMapping, PCFSoftShadowMap,
  BoxGeometry, SphereGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, CircleGeometry, PlaneGeometry, RingGeometry,
  CapsuleGeometry, LatheGeometry, ExtrudeGeometry, TubeGeometry, EdgesGeometry, WireframeGeometry, Shape, CatmullRomCurve3,
  Scene, PerspectiveCamera, WebGLRenderer, HemisphereLight, DirectionalLight, GridHelper, PMREMGenerator, Fog,
} from 'three';
export { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
export { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
