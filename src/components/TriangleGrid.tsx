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
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 25 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 30, damping: 25 });

  useEffect(() => {
    // إنشاء شبكة العنكبوت - تقليل العدد لتحسين الأداء مع تغطية كاملة
    const nodeCount = 60; // تقليل عدد النقاط لتحسين الأداء
    const newNodes: Node[] = [];
    const newConnections: Array<{ from: number; to: number }> = [];
    const maxDistance = 28; // زيادة المسافة القصوى للاتصال لتغطية أفضل

    // إنشاء النقاط مع توزيع أفضل لتغطية كاملة ومتناسقة
    for (let i = 0; i < nodeCount; i++) {
      // توزيع أكثر انتظاماً مع بعض العشوائية
      const gridCols = 10;
      const gridRows = 6;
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
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mouseX.set(x);
        mouseY.set(y);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      return () => {
        container.removeEventListener("mousemove", handleMouseMove);
      };
    }
  }, [mouseX, mouseY]);

  const [mouseEntered, setMouseEntered] = useState(false);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "auto", overflow: "visible" }}
      onMouseEnter={() => setMouseEntered(true)}
      onMouseLeave={() => setMouseEntered(false)}
    >
      {/* تأثير الموجة عند دخول الماوس */}
      {mouseEntered && (
        <MouseRipple mouseX={smoothMouseX} mouseY={smoothMouseY} />
      )}

      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        style={{ pointerEvents: "none" }}
      >
        {/* رسم الخطوط */}
        {connections.map((conn, index) => (
          <ConnectionLine
            key={index}
            from={nodes[conn.from]}
            to={nodes[conn.to]}
            mouseX={smoothMouseX}
            mouseY={smoothMouseY}
            index={index}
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
  index,
}: {
  from: Node;
  to: Node;
  mouseX: any;
  mouseY: any;
  index: number;
}) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const unsubscribeX = mouseX.on("change", (latest: number) => {
      setMousePos((prev) => ({ ...prev, x: latest }));
    });
    const unsubscribeY = mouseY.on("change", (latest: number) => {
      setMousePos((prev) => ({ ...prev, y: latest }));
    });

    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [mouseX, mouseY]);

  // حساب المسافة من الماوس إلى الخط
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const distance = Math.sqrt(
    Math.pow(midX - mousePos.x, 2) + Math.pow(midY - mousePos.y, 2)
  );

  const mouseInfluence = Math.max(0, 1 - distance / 25);
  const baseOpacity = 0.15; // تقليل الشفافية لجعل النصوص أكثر قابلية للقراءة
  const opacity = baseOpacity + mouseInfluence * 0.25;
  const baseStrokeWidth = 0.8; // تقليل سماكة الخط
  const strokeWidth = baseStrokeWidth + mouseInfluence * 0.8;
  const glowSize = 2 + mouseInfluence * 6; // تقليل تأثير glow

  return (
    <motion.line
      x1={`${from.x}%`}
      y1={`${from.y}%`}
      x2={`${to.x}%`}
      y2={`${to.y}%`}
      stroke="rgba(59, 130, 246, 0.4)" // لون أخف
      strokeWidth={strokeWidth}
      opacity={opacity}
      animate={{
        opacity: [baseOpacity, baseOpacity + 0.1, baseOpacity],
      }}
      transition={{
        opacity: {
          duration: 4 + (index % 2),
          repeat: Infinity,
          ease: "easeInOut",
        },
        strokeWidth: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
      style={{
        filter: `drop-shadow(0 0 ${glowSize}px rgba(59, 130, 246, 0.4))`,
      }}
    />
  );
}

function MouseRipple({
  mouseX,
  mouseY,
}: {
  mouseX: any;
  mouseY: any;
}) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    const unsubscribeX = mouseX.on("change", (latest: number) => {
      setMousePos((prev) => {
        const newPos = { ...prev, x: latest };
        // إنشاء ripple جديد عند تحرك الماوس بشكل كبير
        if (Math.abs(prev.x - latest) > 2 || Math.abs(prev.y - latest) > 2) {
          setRipples((prevRipples) => [
            ...prevRipples.slice(-2), // الاحتفاظ بآخر ripple فقط
            { id: Date.now(), x: latest, y: newPos.y },
          ]);
        }
        return newPos;
      });
    });
    const unsubscribeY = mouseY.on("change", (latest: number) => {
      setMousePos((prev) => ({ ...prev, y: latest }));
    });

    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute pointer-events-none"
          style={{
            left: `${ripple.x}%`,
            top: `${mousePos.y}%`,
            transform: `translate(-50%, -50%)`,
          }}
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
        >
          <div
            className="w-32 h-32 rounded-full border-2"
            style={{
              borderColor: "rgba(59, 130, 246, 0.4)",
              boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
            }}
          />
        </motion.div>
      ))}
    </>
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
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const unsubscribeX = mouseX.on("change", (latest: number) => {
      setMousePos((prev) => ({ ...prev, x: latest }));
    });
    const unsubscribeY = mouseY.on("change", (latest: number) => {
      setMousePos((prev) => ({ ...prev, y: latest }));
    });

    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [mouseX, mouseY]);

  // حساب المسافة من الماوس
  const distance = Math.sqrt(
    Math.pow(node.x - mousePos.x, 2) + Math.pow(node.y - mousePos.y, 2)
  );

  const mouseInfluence = Math.max(0, 1 - distance / 20);
  const baseScale = 1;
  const hoverScale = 1 + mouseInfluence * 1.5; // تكبير أكبر
  const baseOpacity = 0.3; // تقليل الشفافية الأساسية
  const hoverOpacity = baseOpacity + mouseInfluence * 0.4;
  const baseGlowSize = 2; // تقليل glow
  const hoverGlowSize = baseGlowSize + mouseInfluence * 15; // glow أقل

  // اختيار اللون حسب المسافة
  const colors = [
    "rgba(59, 130, 246, 0.5)", // blue - أخف
    "rgba(147, 51, 234, 0.5)", // purple - أخف
    "rgba(236, 72, 153, 0.5)", // pink - أخف
  ];
  const colorIndex = node.id % colors.length;
  const baseColor = colors[colorIndex];

  // تحديث حالة hover
  useEffect(() => {
    setIsHovered(mouseInfluence > 0.1);
  }, [mouseInfluence]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        transform: `translate(-50%, -50%)`,
      }}
      animate={{
        scale: hoverScale,
        opacity: hoverOpacity,
      }}
      transition={{
        scale: {
          duration: 0.4,
          ease: "easeOut",
        },
        opacity: {
          duration: 0.4,
          ease: "easeOut",
        },
      }}
    >
      <motion.div
        style={{
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          background: baseColor,
          boxShadow: `0 0 ${hoverGlowSize}px ${baseColor}, 0 0 ${hoverGlowSize * 1.5}px ${baseColor}, 0 0 ${hoverGlowSize * 2}px ${baseColor}`,
        }}
        animate={{
          boxShadow: isHovered
            ? [
                `0 0 ${hoverGlowSize}px ${baseColor}`,
                `0 0 ${hoverGlowSize * 1.2}px ${baseColor}`,
                `0 0 ${hoverGlowSize}px ${baseColor}`,
              ]
            : [
                `0 0 ${baseGlowSize}px ${baseColor}`,
                `0 0 ${baseGlowSize * 1.1}px ${baseColor}`,
                `0 0 ${baseGlowSize}px ${baseColor}`,
              ],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}
