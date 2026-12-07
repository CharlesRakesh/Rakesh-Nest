import { useEffect, useRef } from "react";

interface Props {
    start: string;
    end: string;
    children: React.ReactNode;
}

const SectionComment = ({ start, end, children }: Props) => {

    const startRef = useRef<HTMLDivElement>(null);
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const startComment = document.createComment(start);
        const endComment = document.createComment(end);

        startRef.current?.parentNode?.insertBefore(startComment, startRef.current);
        endRef.current?.parentNode?.insertBefore(endComment, endRef.current);

        return () => {
            startComment.remove();
            endComment.remove();
        };
    }, [start, end]);

    return (
        <>
            <div ref={startRef} style={{ display: "none" }} />
            {children}
            <div ref={endRef} style={{ display: "none" }} />
        </>
    )
}

export default SectionComment
