"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

const ToolGraph = dynamic(() => import("./ToolGraph"), {
  ssr: false,
  loading: () => <Fallback />,
});

function Fallback() {
  const nodes: Array<[number, number]> = [
    [200, 200], [110, 120], [300, 110], [90, 260], [320, 270], [200, 70], [200, 330], [130, 200], [280, 190],
  ];
  return (
    <svg aria-hidden viewBox="0 0 400 400" className="h-full w-full">
      {nodes.slice(1).map(([x, y], i) => (
        <line key={i} x1="200" y1="200" x2={x} y2={y} stroke="#0f766e" strokeOpacity="0.25" />
      ))}
      <circle cx="200" cy="200" r="90" fill="none" stroke="#9aa3ad" strokeOpacity="0.4" />
      <circle cx="200" cy="200" r="150" fill="none" stroke="#0f766e" strokeOpacity="0.2" />
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 ? 9 : 5} fill={i % 2 ? "#9aa3ad" : "#0f766e"} fillOpacity="0.8" />
      ))}
    </svg>
  );
}

class GraphBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Fallback /> : this.props.children; }
}

export default function HeroGraph() {
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      setSupported(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
    } catch {
      setSupported(false);
    }
  }, []);
  if (!supported) return <Fallback />;
  return (
    <GraphBoundary>
      <ToolGraph />
    </GraphBoundary>
  );
}
