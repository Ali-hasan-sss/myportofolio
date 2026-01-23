"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface Node {
  id: number;
  x: number;
  y: number;
  connections: number[];
}

export default function TriangleGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [connections, setConnections] = useState<Array<{ from: number; to: number }>>([]);
  
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const smoothMouseX = useSpring(mouseX, { stiffness: 20, damping: 30 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 20, damping: 30 });

  useEffect(() => {
    // إنشاء شبكة العنكبوت - تقليل العدد لتحسين الأداء
    const nodeCount = 40; // تقليل كبير لتحسين الأداء
    const newNodes: Node[] = [];
    const newConnections: Array<{ from: number; to: number }> = [];
    const maxDistance = 35; // زيادة المسافة لتغطية أفضل مع نقاط أقل

    // إنشاء النقاط مع توزيع أفضل لتغطية كاملة ومتناسقة
    for (let i = 0; i < nodeCount; i++) {
      // توزيع أكثر انتظاماً مع بعض العشوائية
      const gridCols = 8;
      const gridRows = 5;
      const col = (i % gridCols) * (100 / gridCols);
      const row = Math.floor(i / gridCols) * (100 / gridRows);
      
      // توزيع متناسق مع عشوائية محسّنة - تمتد خارج الحدود
      const randomOffsetX = (Math.random() - 0.5) * (100 / gridCols) * 0.5;
      const randomOffsetY = (Math.random() - 0.5) * (100 / gridRows) * 0.5;
      
      // السماح بتمدد خارج الحدود لتغطية كاملة (من -5% إلى 105%)
      const finalX = Math.max(-5, Math.min(105, col + randomOffsetX));
      const finalY = Math.max(-5, Math.min(105, row + randomOffsetY));
      
      newNodes.push({
        id: i,
        x: finalX,
        y: finalY,
        connections: [],
      });
    }

    // إنشاء الاتصالات (الخطوط)
    for (let i = 0; i < newNodes.length; i++) {
      for (let j = i + 1; j < newNodes.length; j++) {
        const dx = newNodes[i].x - newNodes[j].x;
        const dy = newNodes[i].y - newNodes[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // الاتصال بين النقاط القريبة
        if (distance < maxDistance) {
          newConnections.push({ from: i, to: j });
          newNodes[i].connections.push(j);
          newNodes[j].connections.push(i);
        }
      }
    }

    setNodes(newNodes);
    setConnections(newConnections);
  }, []);

  useEffect(() => {
    let rafId: number;
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = containerRef.current?.getBoundingClientRect();
          if (rect) {
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            mouseX.set(x);
            mouseY.set(y);
          }
        });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove, { passive: true });
      return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        cancelAnimationFrame(rafId);
      };
    }
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{ 
        pointerEvents: "auto", 
        overflow: "visible",
        willChange: "transform",
        contain: "layout style paint"
      }}
    >
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        style={{ pointerEvents: "none" }}
      >
        {/* رسم الخطوط */}
        {connections.map((conn, index) => (
          <ConnectionLine
            key={`${conn.from}-${conn.to}`}
            from={nodes[conn.from]}
            to={nodes[conn.to]}
            mouseX={smoothMouseX}
            mouseY={smoothMouseY}
          />
        ))}
      </svg>

      {/* رسم النقاط */}
      {nodes.map((node) => (
        <WebNode
          key={node.id}
          node={node}
          mouseX={smoothMouseX}
          mouseY={smoothMouseY}
        />
      ))}
    </div>
  );
}

function ConnectionLine({
  from,
  to,
  mouseX,
  mouseY,
}: {
  from: Node;
  to: Node;
  mouseX: any;
  mouseY: any;
}) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    let rafId: number;
    const updateMouse = () => {
      rafId = requestAnimationFrame(() => {
        const x = mouseX.get();
        const y = mouseY.get();
        setMousePos({ x, y });
      });
    };
    
    const unsubscribeX = mouseX.on("change", updateMouse);
    const unsubscribeY = mouseY.on("change", updateMouse);

    return () => {
      unsubscribeX();
      unsubscribeY();
      cancelAnimationFrame(rafId);
    };
  }, [mouseX, mouseY]);

  // حساب المسافة من الماوس إلى الخط
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const distance = Math.sqrt(
    Math.pow(midX - mousePos.x, 2) + Math.pow(midY - mousePos.y, 2)
  );

  const mouseInfluence = Math.max(0, 1 - distance / 35);
  const baseOpacity = 0.1;
  const opacity = baseOpacity + mouseInfluence * 0.1;
  const baseStrokeWidth = 0.5;
  const strokeWidth = baseStrokeWidth + mouseInfluence * 0.3;

  return (
    <line
      x1={`${from.x}%`}
      y1={`${from.y}%`}
      x2={`${to.x}%`}
      y2={`${to.y}%`}
      stroke="rgba(59, 130, 246, 0.25)"
      strokeWidth={strokeWidth}
      opacity={opacity}
      style={{
        transition: "opacity 0.5s ease-out, stroke-width 0.5s ease-out",
      }}
    />
  );
}

function WebNode({
  node,
  mouseX,
  mouseY,
}: {
  node: Node;
  mouseX: any;
  mouseY: any;
}) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    let rafId: number;
    const updateMouse = () => {
      rafId = requestAnimationFrame(() => {
        const x = mouseX.get();
        const y = mouseY.get();
        setMousePos({ x, y });
      });
    };
    
    const unsubscribeX = mouseX.on("change", updateMouse);
    const unsubscribeY = mouseY.on("change", updateMouse);

    return () => {
      unsubscribeX();
      unsubscribeY();
      cancelAnimationFrame(rafId);
    };
  }, [mouseX, mouseY]);

  // حساب المسافة من الماوس
  const distance = Math.sqrt(
    Math.pow(node.x - mousePos.x, 2) + Math.pow(node.y - mousePos.y, 2)
  );

  const mouseInfluence = Math.max(0, 1 - distance / 30);
  const baseScale = 1;
  const hoverScale = 1 + mouseInfluence * 0.5;
  const baseOpacity = 0.2;
  const hoverOpacity = baseOpacity + mouseInfluence * 0.15;
  const baseGlowSize = 1;
  const hoverGlowSize = baseGlowSize + mouseInfluence * 5;

  // اختيار اللون حسب المسافة
  const colors = [
    "rgba(59, 130, 246, 0.4)",
    "rgba(147, 51, 234, 0.4)",
    "rgba(236, 72, 153, 0.4)",
  ];
  const colorIndex = node.id % colors.length;
  const baseColor = colors[colorIndex];

  return (
    <div
      className="absolute"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        transform: `translate(-50%, -50%) scale(${hoverScale})`,
        opacity: hoverOpacity,
        willChange: "transform, opacity",
        transition: "transform 0.6s ease-out, opacity 0.6s ease-out",
      }}
    >
      <div
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: baseColor,
          boxShadow: `0 0 ${hoverGlowSize}px ${baseColor}`,
        }}
      />
    </div>
  );
}
