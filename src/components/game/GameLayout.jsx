import { Component } from "react";
import { connect } from "react-redux";
import PropTypes from "prop-types";

import { InformationContainer } from "../information/InformationContainer";
import { FieldContainer } from "../field/FieldContainer";

import styles from "./gameLayout.module.css";

class GameLayoutComponent extends Component {
	render() {
		const { restart } = this.props;

		return (
			<div className={styles.container__table}>
				<div className={styles.container__list}>
					<div>
						<InformationContainer />
					</div>

					<div>
						<FieldContainer />

						<button
							className={styles.button__start_again}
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
