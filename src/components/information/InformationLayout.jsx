import { Component } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import {
	selectCurrentPlayer,
	selectIsDraw,
	selectWinner,
} from "../../selectors";

import styles from "./informationLayout.module.css";

class InformationLayoutComponent extends Component {
	render() {
		const { isDraw, winner, currentPlayer } = this.props;

		return (
			<>
				<div className={styles.information__title}>
					<p>
						<span className={styles.blue__text}>TIC</span>{" "}
						<span className={styles.red__text}>TAC</span>{" "}
						<span className={styles.black__text}>TOE</span>{" "}
					</p>
				</div>

				<div className={styles.information__message}>
					{isDraw && (
						<label className={styles.green__text}>Draw</label>
					)}

					{winner && (
						<label
							className={
								winner === "O"
									? styles.red__text
									: styles.blue__text
							}
						>
							{`Win player ${winner}!`}
						</label>
					)}

					{!winner && !isDraw && (
						<label className={styles.black__text}>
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
