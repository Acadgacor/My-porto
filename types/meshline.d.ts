import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

type MeshLineGeometryProps = any;
type MeshLineMaterialProps = any;

declare module '@react-three/fiber' {
  interface ThreeElements {
    meshLineGeometry: MeshLineGeometryProps;
    meshLineMaterial: MeshLineMaterialProps;
  }
}
