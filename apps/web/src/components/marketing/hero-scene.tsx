'use client';

/**
 * Cena 3D do hero: o símbolo do MinhaClasse em volume, cercado de objetos
 * da rotina de aula (folhas de material, lápis marca-texto, calendário).
 * Tudo é geometria procedural: nenhum modelo ou textura externa para baixar.
 */
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import type { Group } from 'three';

const INK = '#0d1533';
const ROYAL = '#2d4bf0';
const HIGHLIGHT = '#ffd84d';
const LINE = '#dfe4f2';

/** "m" de dois arcos sobre o bloco azul + ponto amarelo (proporções do SVG do logo). */
function LogoBlock() {
  const dot = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (dot.current) dot.current.position.z = 0.5 + Math.sin(clock.elapsedTime * 2) * 0.06;
  });

  const tube = 0.105;
  const arcR = 0.285;
  const legTop = 0.03;
  const legBottom = -0.54;
  const legH = legTop - legBottom;
  const legs = [-0.57, 0, 0.57];

  return (
    <group>
      <RoundedBox args={[2.4, 2.4, 0.7]} radius={0.34} smoothness={8}>
        <meshPhysicalMaterial
          color={ROYAL}
          roughness={0.28}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.15}
        />
      </RoundedBox>
      <group position={[0, 0, 0.36]}>
        {[-arcR, arcR].map((x) => (
          <mesh key={x} position={[x, legTop, 0]}>
            <torusGeometry args={[arcR, tube, 24, 64, Math.PI]} />
            <meshStandardMaterial color="#ffffff" roughness={0.35} />
          </mesh>
        ))}
        {legs.map((x) => (
          <group key={x}>
            <mesh position={[x, legBottom + legH / 2, 0]}>
              <cylinderGeometry args={[tube, tube, legH, 24]} />
              <meshStandardMaterial color="#ffffff" roughness={0.35} />
            </mesh>
            <mesh position={[x, legBottom, 0]}>
              <sphereGeometry args={[tube, 24, 16]} />
              <meshStandardMaterial color="#ffffff" roughness={0.35} />
            </mesh>
          </group>
        ))}
      </group>
      <group ref={dot} position={[0.66, 0.62, 0.5]}>
        <mesh>
          <sphereGeometry args={[0.22, 48, 32]} />
          <meshPhysicalMaterial
            color={HIGHLIGHT}
            roughness={0.2}
            clearcoat={1}
            emissive={HIGHLIGHT}
            emissiveIntensity={0.15}
          />
        </mesh>
      </group>
    </group>
  );
}

/** Folha de material: papel branco com faixa de título e linhas de texto. */
function Sheet({ accent = ROYAL, lines = 5 }: { accent?: string; lines?: number }) {
  const rows = useMemo(() => Array.from({ length: lines }, (_, i) => i), [lines]);
  return (
    <group>
      <RoundedBox args={[1.25, 1.65, 0.04]} radius={0.06} smoothness={4}>
        <meshStandardMaterial color="#ffffff" roughness={0.6} />
      </RoundedBox>
      <mesh position={[-0.12, 0.6, 0.025]}>
        <boxGeometry args={[0.8, 0.13, 0.01]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
      {rows.map((i) => (
        <mesh key={i} position={[i % 3 === 2 ? -0.17 : 0, 0.32 - i * 0.17, 0.025]}>
          <boxGeometry args={[i % 3 === 2 ? 0.7 : 1.0, 0.055, 0.01]} />
          <meshStandardMaterial color={LINE} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

/** Marca-texto: corpo amarelo sextavado, ponta chanfrada e tampa marinho. */
function Marker() {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.13, 0.13, 1.5, 6]} />
        <meshPhysicalMaterial color={HIGHLIGHT} roughness={0.3} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0.88, 0]}>
        <cylinderGeometry args={[0.07, 0.11, 0.26, 6]} />
        <meshStandardMaterial color={INK} roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.86, 0]}>
        <cylinderGeometry args={[0.135, 0.135, 0.22, 24]} />
        <meshStandardMaterial color={INK} roughness={0.4} />
      </mesh>
    </group>
  );
}

/** Calendário de aula: bloco claro com barra royal e grade de dias. */
function CalendarTile() {
  const cells = useMemo(() => Array.from({ length: 9 }, (_, i) => i), []);
  return (
    <group>
      <RoundedBox args={[1, 1, 0.16]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </RoundedBox>
      <RoundedBox args={[1, 0.26, 0.17]} radius={0.08} smoothness={4} position={[0, 0.37, 0.005]}>
        <meshStandardMaterial color={ROYAL} roughness={0.4} />
      </RoundedBox>
      {cells.map((i) => (
        <mesh key={i} position={[-0.27 + (i % 3) * 0.27, 0.08 - Math.floor(i / 3) * 0.2, 0.085]}>
          <boxGeometry args={[0.16, 0.12, 0.01]} />
          <meshStandardMaterial color={i === 4 ? HIGHLIGHT : LINE} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/** Inclina a cena na direção do ponteiro, com suavização. */
function Rig({ children, still }: { children: React.ReactNode; still: boolean }) {
  const group = useRef<Group>(null);
  useFrame(({ pointer }, delta) => {
    if (!group.current || still) return;
    const k = 1 - Math.exp(-delta * 3);
    group.current.rotation.y += (pointer.x * 0.35 - group.current.rotation.y) * k;
    group.current.rotation.x += (-pointer.y * 0.2 - group.current.rotation.x) * k;
  });
  return <group ref={group}>{children}</group>;
}

export default function HeroScene({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const speed = reducedMotion ? 0 : 1;
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 11], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reducedMotion ? 'demand' : 'always'}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 6]} intensity={1.3} />
      <directionalLight position={[-6, -2, 3]} intensity={0.35} color="#c9d3ff" />

      <Rig still={reducedMotion}>
        <Float speed={1.6 * speed} rotationIntensity={0.35} floatIntensity={0.7}>
          <group rotation={[0.12, -0.42, 0.04]}>
            <LogoBlock />
          </group>
        </Float>

        <Float speed={1.2 * speed} rotationIntensity={0.6} floatIntensity={1}>
          <group position={[-2.35, 0.95, -1.2]} rotation={[0.1, 0.5, 0.16]}>
            <Sheet />
          </group>
        </Float>

        <Float speed={1.4 * speed} rotationIntensity={0.5} floatIntensity={0.9}>
          <group position={[2.25, -1.05, 0.4]} rotation={[-0.1, -0.55, -0.12]} scale={0.85}>
            <Sheet accent={HIGHLIGHT} lines={4} />
          </group>
        </Float>

        <Float speed={2 * speed} rotationIntensity={1} floatIntensity={1.2}>
          <group position={[2.15, 1.45, -0.6]} rotation={[0.4, 0.2, -0.9]} scale={0.9}>
            <Marker />
          </group>
        </Float>

        <Float speed={1.3 * speed} rotationIntensity={0.7} floatIntensity={0.8}>
          <group position={[-2.05, -1.35, 0.6]} rotation={[0.25, 0.55, 0.1]} scale={0.95}>
            <CalendarTile />
          </group>
        </Float>

        {[
          [-1.3, 1.85, 0.4, 0.09],
          [1.2, -2.0, -0.4, 0.07],
          [3.0, 0.2, -1.5, 0.11],
          [-3.1, -0.2, -1.8, 0.08],
        ].map(([x, y, z, r], i) => (
          <Float key={i} speed={2.2 * speed} floatIntensity={1.4}>
            <mesh position={[x!, y!, z!]}>
              <sphereGeometry args={[r!, 32, 16]} />
              <meshStandardMaterial color={i % 2 ? HIGHLIGHT : ROYAL} roughness={0.3} />
            </mesh>
          </Float>
        ))}
      </Rig>

      <ContactShadows
        position={[0, -2.5, 0]}
        opacity={0.22}
        scale={12}
        blur={2.8}
        far={4}
        color={INK}
      />

      {/* Iluminação de estúdio gerada localmente (sem baixar HDR). */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, -6]} scale={[10, 4, 1]} />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[-6, 1, 2]}
          scale={[4, 8, 1]}
          color="#dbe3ff"
        />
        <Lightformer form="circle" intensity={1.6} position={[5, 2, 4]} scale={3} />
      </Environment>
    </Canvas>
  );
}
