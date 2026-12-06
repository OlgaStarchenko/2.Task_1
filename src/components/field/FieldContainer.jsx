import { Component } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import {
	selectCurrentPlayer,
	selectField,
	selectIsGameEnded,
	selectIsDraw,
	selectWinner,
	selectWinLine,
} from "../../selectors";

import { FieldLayout } from "./FieldLayout";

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

class FieldContainerComponent extends Component {
	constructor(props) {
		super(props);

		this.makeMove = this.makeMove.bind(this);
		this.checkWinner = this.checkWinner.bind(this);
	}

	makeMove(index) {
		const {
			field,
			isGameEnded,
			currentPlayer,
			setField,
			setWinner,
			setIsGameEnded,
			setIsDraw,
			setCurrentPlayer,
		} = this.props;

		if (field[index] !== "" || isGameEnded) return;

		const newField = [...field];
		newField[index] = currentPlayer;

		setField(newField);

		const winner = this.checkWinner(newField);

		if (winner) {
			setWinner(winner);
			setIsGameEnded(true);
			setIsDraw(false);
			return;
		}

		const isDraw = newField.every((item) => item !== "");

		if (isDraw) {
			setIsDraw(true);
			return;
		}

		setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
	}

	checkWinner(field) {
		for (const combination of WIN_COMBINATIONS) {
			const [a, b, c] = combination;

			if (field[a] && field[a] === field[b] && field[a] === field[c]) {
				this.props.setWinLine(combination);
				return field[a];
			}
		}

		return null;
	}

	render() {
		return (
			<FieldLayout
				field={this.props.field}
				isDraw={this.props.isDraw}
				winner={this.props.winner}
				winLine={this.props.winLine}
				makeMove={this.makeMove}
			/>
		);
	}
}

FieldContainerComponent.propTypes = {
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	currentPlayer: PropTypes.string.isRequired,
	isGameEnded: PropTypes.bool.isRequired,
	isDraw: PropTypes.bool.isRequired,
	winner: PropTypes.string,
	winLine: PropTypes.arrayOf(PropTypes.number).isRequired,
	setField: PropTypes.func.isRequired,
	setCurrentPlayer: PropTypes.func.isRequired,
	setIsGameEnded: PropTypes.func.isRequired,
	setIsDraw: PropTypes.func.isRequired,
	setWinner: PropTypes.func.isRequired,
	setWinLine: PropTypes.func.isRequired,
};

const mapStateToProps = (state) => ({
	field: selectField(state),
	isGameEnded: selectIsGameEnded(state),
	currentPlayer: selectCurrentPlayer(state),
	isDraw: selectIsDraw(state),
	winner: selectWinner(state),
	winLine: selectWinLine(state),
});

const mapDispatchToProps = (dispatch) => ({
	setField: (field) => dispatch({ type: "SET_FIELD", payload: field }),
	setCurrentPlayer: (player) =>
		dispatch({ type: "SET_CURRENT_PLAYER", payload: player }),
	setIsGameEnded: (value) =>
		dispatch({ type: "SET_IS_GAME_ENDED", payload: value }),
	setIsDraw: (value) => dispatch({ type: "SET_IS_DRAW", payload: value }),
	setWinner: (winner) => dispatch({ type: "SET_WINNER", payload: winner }),
	setWinLine: (line) => dispatch({ type: "SET_WIN_LINE", payload: line }),
});

export const FieldContainer = connect(
	mapStateToProps,
	mapDispatchToProps,
)(FieldContainerComponent);
