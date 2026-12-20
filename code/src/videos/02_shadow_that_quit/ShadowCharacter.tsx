import React from 'react';
import * as THREE from 'three';
import type {ShadowPose} from './shadow';

const unit = new THREE.BoxGeometry(1, 1, 1);
const ball = new THREE.SphereGeometry(0.5, 12, 8);
const silhouette = new THREE.MeshBasicMaterial({color: '#08080a', toneMapped: false, side: THREE.DoubleSide});
const limb = new THREE.MeshBasicMaterial({color: '#08080a', toneMapped: false});

const Piece: React.FC<{geometry: THREE.BufferGeometry; position: [number, number, number]; scale: [number, number, number]; rotation?: [number, number, number]; material?: THREE.Material}> = ({geometry, position, scale, rotation = [0, 0, 0], material = silhouette}) => (
  <mesh geometry={geometry} material={material} position={position} scale={scale} rotation={rotation} />
);

const segment = (a: [number, number], b: [number, number], width: number, material: THREE.Material) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
  return <Piece key={`${a[0]}-${a[1]}-${b[0]}-${b[1]}`} geometry={unit} material={material}
    position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]} scale={[width, length + width * 0.55, width]}
    rotation={[0, 0, -Math.atan2(dx, dy)]} />;
};

export const ShadowCharacter: React.FC<{pose: ShadowPose | null; frame: number}> = ({pose, frame}) => {
  if (!pose || pose.alpha <= 0.001) return null;
  const phase = frame * 0.31;
  const stride = pose.walk * Math.sin(phase) * 0.42;
  const legA: [number, number][] = [[-0.09, 0.49], [-0.09 + stride, 0.22], [-0.09 - stride * 0.58, 0.015]];
  const legB: [number, number][] = [[0.09, 0.49], [0.09 - stride, 0.22], [0.09 + stride * 0.58, 0.015]];
  const armSwing = pose.walk * Math.sin(phase + Math.PI) * 0.28;
  const armA: [number, number][] = [[-0.15, 0.88], [-0.27 - armSwing, 0.65], [-0.25 + armSwing, 0.46]];
  const armB: [number, number][] = [[0.15, 0.88], [0.27 + armSwing, 0.65], [0.25 - armSwing, 0.46]];
  const bob = pose.walk * Math.abs(Math.sin(phase * 2)) * 0.035;
  return (
    <group position={pose.p} rotation={[0, pose.yaw, 0]} scale={[1, 1, 1]}>
      <group position={[0, bob, 0]}>
        <Piece geometry={ball} position={[0, 1.2, 0]} scale={[0.16, 0.18, 0.035]} />
        <Piece geometry={unit} position={[0, 0.7, 0]} scale={[0.19, 0.53, 0.055]} rotation={[0, 0, -0.035]} />
        {segment(legA[0], legA[1], 0.065, limb)}
        {segment(legA[1], legA[2], 0.052, limb)}
        {segment(legB[0], legB[1], 0.065, limb)}
        {segment(legB[1], legB[2], 0.052, limb)}
        {segment(armA[0], armA[1], 0.055, limb)}
        {segment(armA[1], armA[2], 0.045, limb)}
        {segment(armB[0], armB[1], 0.055, limb)}
        {segment(armB[1], armB[2], 0.045, limb)}
      </group>
    </group>
  );
};
