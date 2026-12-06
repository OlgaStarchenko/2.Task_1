import { Component } from "react";
import PropTypes from "prop-types";

export class FieldLayout extends Component {
	getClassName(index) {
		const { winLine, winner, isDraw } = this.props;

		let className =
			"box-border w-[130px] h-[130px] bg-transparent text-[100px] font-normal font-['Indie_Flower',cursive]";

		// Вертикальные внутренние границы
		if ([1, 4, 7].includes(index)) {
			className += " border-l-4 border-r-4 border-black";
		}

		// Горизонтальные внутренние границы
		if ([3, 4, 5].includes(index)) {
			className += " border-t-4 border-b-4 border-black";
		}

		if (winLine.includes(index)) {
			className += winner === "O" ? " text-[#ce2424]" : " text-[#363698]";
		} else if (isDraw) {
			className += " text-[#7b7b7e]";
		}

		return className;
	}
	render() {
		const { field, makeMove } = this.props;

		return (
			<div className="grid grid-cols-3 place-items-center mb-[15px]">
				{field.map((player, index) => (
					<button
						key={index}
						className={this.getClassName(index)}
						onClick={() => makeMove(index)}
					>
						{player}
					</button>
				))}
			</div>
		);
	}
}

FieldLayout.propTypes = {
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	makeMove: PropTypes.func.isRequired,
	winLine: PropTypes.arrayOf(PropTypes.number).isRequired,
	winner: PropTypes.string,
	isDraw: PropTypes.bool.isRequired,
	makeMove: PropTypes.func.isRequired,
};
