import { Component } from "react";
import { connect } from "react-redux";
import PropTypes from "prop-types";

import { InformationContainer } from "../information/InformationContainer";
import { FieldContainer } from "../field/FieldContainer";

class GameLayoutComponent extends Component {
	render() {
		const { restart } = this.props;

		return (
			<div
				className="w-full h-[680px] bg-center bg-cover flex justify-center items-center"
				style={{ backgroundImage: 'url("/каньон песчаный.jpg")' }}
			>
				<div
					className="w-[405px] h-[600px] flex justify-between items-center flex-col bg-center bg-cover"
					style={{ backgroundImage: 'url("/Notebook_sheet.jpg")' }}
				>
					<div>
						<InformationContainer />
					</div>

					<div>
						<FieldContainer />

						<button
							className="font-['Indie_Flower',cursive] font-normal text-[45px] bg-transparent text-black w-full mb-[10px]"
							onClick={restart}
						>
							Start again
						</button>
					</div>
				</div>
			</div>
		);
	}
}

GameLayoutComponent.propTypes = {
	restart: PropTypes.func.isRequired,
};

const mapDispatchToProps = (dispatch) => ({
	restart: () => dispatch({ type: "RESTART_GAME" }),
});

export const GameLayout = connect(
	null,
	mapDispatchToProps,
)(GameLayoutComponent);
