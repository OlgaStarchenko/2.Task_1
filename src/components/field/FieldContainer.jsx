import {
	selectCurrentPlayer,
	selectField,
	selectIsGameEnded,
} from "../../selectors";
import { FieldLayout } from "./FieldLayout";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";

export function FieldContainer() {
	FieldContainer.propTypes = {
		field: PropTypes.arrayOf(PropTypes.string).isRequired,
		setField: PropTypes.func.isRequired,
		currentPlayer: PropTypes.string.isRequired,
		setCurrentPlayer: PropTypes.func.isRequired,
		setIsGameEnded: PropTypes.func.isRequired,
		setIsDraw: PropTypes.func.isRequired,
		isGameEnded: PropTypes.bool.isRequired,
		setWinner: PropTypes.func.isRequired,
		winLine: PropTypes.arrayOf(PropTypes.number).isRequired,
		setWinLine: PropTypes.func.isRequired,
		winner: PropTypes.string.isRequired,
		isDraw: PropTypes.bool.isRequired,
	};

	const dispatch = useDispatch();

	const WIN_COMBINATIONS = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];

	const field = useSelector(selectField);
	const isGameEnded = useSelector(selectIsGameEnded);
	const currentPlayer = useSelector(selectCurrentPlayer);

	function makeMove(index) {
		if (field[index] !== "" || isGameEnded) return;

		const newField = [...field];
		newField[index] = currentPlayer;

		dispatch({
			type: "SET_FIELD",
			payload: newField,
		});

		const winner = checkWinner(newField);
		if (winner) {
			dispatch({
				type: "SET_WINNER",
				payload: winner,
			});

			dispatch({
				type: "SET_IS_GAME_ENDED",
				payload: true,
			});

			dispatch({
				type: "SET_IS_DRAW",
				payload: false,
			});

			return winner;
		}

		const isDraw = newField.every((item) => item !== "");
		if (isDraw) {
			dispatch({
				type: "SET_IS_DRAW",
				payload: true,
			});

			return;
		}

		dispatch({
			type: "SET_CURRENT_PLAYER",
			payload: currentPlayer === "X" ? "O" : "X",
		});
	}

	function checkWinner(field) {
		for (let combination of WIN_COMBINATIONS) {
			const [a, b, c] = combination;

			if (field[a] && field[a] === field[b] && field[a] === field[c]) {
				dispatch({
					type: "SET_WIN_LINE",
					payload: combination,
				});

				return field[a];
			}
		}
		return null;
	}

	return <FieldLayout makeMove={makeMove} />;
}
