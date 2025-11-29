import { useState } from "react";

function Salom() {
    return <h1>Salom</h1>;
}

function Card() {
    return <h1>Card component</h1>;
}

function Card2() {
    return <p>button component</p>;
}

function Card3() {
    return <p>user ma'lumot</p>;
}

function Salom2(props) {
    return <h1>Salom, {props.name}</h1>;
}

function Couter() {
    const [son, setSon] = useState(9999999999);

    return (
        <div>
            <h1>{son}</h1>
            <button onClick={() => setSon(son + 1)}>+</button>
        </div>
    );
}

export { Card, Card2, Card3, Salom2, Salom, Couter };
