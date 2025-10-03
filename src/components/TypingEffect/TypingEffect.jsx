import React, { useEffect, useState } from "react";


const TypingEffect = ({ DYNAMIC_TEXTS, speed = 100 }) => {
       const [text, setText] = useState("");
        const [isDeleting, setIsDeleting] = useState(false);
        const [loopIndex, setLoopIndex] = useState(0);
        const [typingSpeed, setTypingSpeed] = useState(speed);

useEffect(() => {
        const current = DYNAMIC_TEXTS[loopIndex % DYNAMIC_TEXTS.length];
        // fetchArticles();
        // Typing and deleting logic
        const handleTyping = () => {
            if (!isDeleting) {
                // typing forward
                setText(current.substring(0, text.length + 1));
                setTypingSpeed(150);
                if (text === current) {
                    setIsDeleting(true);
                    setTypingSpeed(2000); // pause before deleting
                }
            } else {
                // deleting backward
                setText(current.substring(0, text.length - 1));
                setTypingSpeed(100);
                if (text.length === 1) {
                    setIsDeleting(false);
                    setLoopIndex((prev) => prev + 1);
                    setTypingSpeed(500); // pause before typing next word
                }
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);

        return () => clearTimeout(timer); // cleanup on unmount
    }, [text, isDeleting, loopIndex, typingSpeed]);
    return (<h4 className="dynamic-text text-info">{text}</h4>)
}

export default TypingEffect