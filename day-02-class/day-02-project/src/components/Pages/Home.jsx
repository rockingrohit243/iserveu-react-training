
import PropsDemo from "../props/PropsDemo";
import Toggle from "../state/Toggle";
import TextMirror from "../state/TextMirror";
import HoverBox from "../events/HoverBox";
import TrafficLight from "../conditional/TrafficLight";
import TodoList from "../lists/TodoList";
import ThemeToggle from "../hooks/ThemeToggle";
import UseStateDemo from "../hooks/UseStateDemo";
import UseEffectDemo from "../hooks/UseEffectDemo";
import UseRefDemo from "../hooks/UseRefDemo";
import UseMemoDemo from "../hooks/UseMemoDemo";
import UseCallbackDemo from "../hooks/UseCallbackDemo";
import UseReducerDemo from "../hooks/UseReducerDemo";
import TrafficLightContainer from "../conditional/TrafficLightContainer";



const Home = () => {
    return (
        <div>
            <h1>🌈 React Workshop Project</h1>
            <ThemeToggle />
            <div className="container">
                <PropsDemo />
                <Toggle />
                <TextMirror />
                <HoverBox />
                <TrafficLightContainer />
                <TodoList />
            </div>
            <h1>📘 Chapter: Hooks</h1>
            <div className="container">
                <UseStateDemo />
                <UseEffectDemo />
                <UseRefDemo />
                <UseMemoDemo />
                <UseCallbackDemo />
                <UseReducerDemo />
            </div>
        </div>
    );
};

export default Home;