import ReactDOM from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { GameContainer } from "./components/game/GameContainer";
import { store } from "./store";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
	<Provider store={store}>
		<GameContainer />
	</Provider>,
);
