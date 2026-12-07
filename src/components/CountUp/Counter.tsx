import { useCountUp } from "../../hooks";


interface Props {
    end: number;
    inView: boolean;
}

const Counter = ({ end, inView }: Props) => {
    const count = useCountUp(end, inView);

    return (
        <>
            <span className="count">{count}</span>
        </>
    )
};

export default Counter;