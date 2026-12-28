// apps/web/public/lab3d/vendor/three.min.js shu ro'yxatdan yig'iladi: faqat ishlatiladigan qismlar, bitta fayl, internetsiz.
// Sahnaga yangi THREE.* klassi kerak bo'lsa, uni shu yerga qo'shib, alohida papkada qayta yig'ing:
//   npm install three@0.180.0 esbuild@0.28.2
//   npx esbuild three-entry.mjs --bundle --minify --format=iife --global-name=THREE --legal-comments=inline --outfile=three.min.js
export {
  Group, Vector2, Vector3, Vector4, Matrix3, Matrix4, Box3, Sphere, Plane, Ray, Raycaster, Quaternion, Euler, Color, MathUtils,
  Mesh, Sprite, Line, LineSegments, LineLoop, Points, InstancedMesh, BufferGeometry, BufferAttribute, InstancedBufferAttribute, DynamicDrawUsage,
  MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, LineBasicMaterial, SpriteMaterial, PointsMaterial, ShaderMaterial, CanvasTexture, DataTexture,
  SRGBColorSpace, NoColorSpace, RepeatWrapping, ClampToEdgeWrapping, LinearFilter, LinearMipmapLinearFilter, NearestFilter, RGBAFormat, UnsignedByteType,
  DoubleSide, FrontSide, BackSide, AdditiveBlending, NormalBlending, MultiplyBlending, ACESFilmicToneMapping, NeutralToneMapping, AgXToneMapping, NoToneMapping, PCFSoftShadowMap, VSMShadowMap,
  BoxGeometry, SphereGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, CircleGeometry, PlaneGeometry, RingGeometry, IcosahedronGeometry, OctahedronGeometry,
  CapsuleGeometry, LatheGeometry, ExtrudeGeometry, ShapeGeometry, TubeGeometry, EdgesGeometry, WireframeGeometry, Shape, Path, CatmullRomCurve3, QuadraticBezierCurve3,
  Scene, PerspectiveCamera, WebGLRenderer, WebGLRenderTarget, HemisphereLight, AmbientLight, DirectionalLight, PointLight, SpotLight, GridHelper, PMREMGenerator, Fog, MOUSE, TOUCH,
} from 'three';
export { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
export { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
