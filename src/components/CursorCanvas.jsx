"use client";

import { useEffect, useRef } from "react";

const CursorCanvas = () => {
    const canvasRef = useRef(null);
    const targetPos = useRef({ x: 0, y: 0 });
    const currentPos = useRef({ x: 0, y: 0 });
    const points = useRef([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let animationFrameId;

        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            targetPos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
            currentPos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        };
        setCanvasSize();
        window.addEventListener("resize", setCanvasSize);

        const handleMouseMove = (e) => {
            targetPos.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener("mousemove", handleMouseMove);

        const lerp = (start, end, factor) => {
            return start + (end - start) * factor;
        };

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // 관성 효과 (0.15: 부드러움과 반응속도의 균형)
            currentPos.current.x = lerp(currentPos.current.x, targetPos.current.x, 0.15);
            currentPos.current.y = lerp(currentPos.current.y, targetPos.current.y, 0.15);

            points.current.push({
                x: currentPos.current.x,
                y: currentPos.current.y,
                age: 0,
            });

            // 꼬리 길이 관리 (숫자가 클수록 꼬리가 길어짐)
            points.current = points.current
                .filter((p) => p.age < 25)
                .map((p) => ({ ...p, age: p.age + 1 }));

            const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            gradient.addColorStop(0, "#BF953F");
            gradient.addColorStop(0.5, "#FCF6BA");
            gradient.addColorStop(1, "#AA771C");

            ctx.shadowColor = "#FFD700";
            ctx.shadowBlur = 12; // 빛 번짐을 조금 더 강하게
            ctx.lineCap = "round";
            ctx.lineJoin = "round";

            if (points.current.length > 2) {
                ctx.beginPath();
                ctx.moveTo(points.current[0].x, points.current[0].y);

                for (let i = 1; i < points.current.length - 1; i++) {
                    const point = points.current[i];
                    const nextPoint = points.current[i + 1];

                    // [변경됨] 두께 조절: 시작 두께를 4 -> 10으로 키움
                    // 머리는 굵고(10px), 꼬리는 얇게(0px) 빠짐
                    const thickness = (1 - point.age / 25) * 10;

                    ctx.lineWidth = Math.max(0.5, thickness);
                    ctx.strokeStyle = gradient;

                    ctx.beginPath();
                    ctx.moveTo(point.x, point.y);
                    ctx.lineTo(nextPoint.x, nextPoint.y);
                    ctx.stroke();
                }
            }

            // [추가됨] 커서 머리(Head) 그리기
            // 선 맨 앞에 반짝이는 금속 구슬을 추가해서 커서 위치를 명확하게 함
            ctx.beginPath();
            // 반지름 5px짜리 원을 그림 (원하는 크기로 조절 가능)
            ctx.arc(currentPos.current.x, currentPos.current.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = "#FCF6BA"; // 가장 밝은 금색
            ctx.fill();

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener("resize", setCanvasSize);
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="cursor-canvas" />;
};

export default CursorCanvas;
