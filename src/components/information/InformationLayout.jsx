import { Component } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import {
	selectCurrentPlayer,
	selectIsDraw,
	selectWinner,
} from "../../selectors";

class InformationLayoutComponent extends Component {
	render() {
		const { isDraw, winner, currentPlayer } = this.props;

		return (
			<>
				<div className="flex justify-center mt-[20px] font-['Indie_Flower',cursive] font-bold text-[30px] text-black">
					<p>
						<span className="text-[#363698]">TIC</span>{" "}
						<span className="text-[#ce2424]">TAC</span>{" "}
						<span className="text-black">TOE</span>
					</p>
				</div>

				<div className="flex justify-center mt-[10px] font-['Indie_Flower',cursive] font-normal text-[45px]">
					{isDraw && (
						<label className="text-[#7b7b7e] text-[45px]">
							Draw
						</label>
					)}

					{winner && (
						<label
							className={
								winner === "O"
									? "text-[#ce2424] text-[45px]"
									: "text-[#363698] text-[45px]"
							}
						>
							{`Win player ${winner}!`}
						</label>
					)}

					{!winner && !isDraw && (
						<label className="text-black text-[45px]">
							{`Walks player ${currentPlayer}...`}
						</label>
					)}
				</div>
			</>
		);
	}
}

InformationLayoutComponent.propTypes = {
	currentPlayer: PropTypes.string.isRequired,
	isDraw: PropTypes.bool.isRequired,
	winner: PropTypes.string,
};

const mapStateToProps = (state) => ({
	currentPlayer: selectCurrentPlayer(state),
	isDraw: selectIsDraw(state),
	winner: selectWinner(state),
});

export const InformationLayout = connect(mapStateToProps)(
	InformationLayoutComponent,
);
