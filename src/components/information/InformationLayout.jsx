import styles from "./informationLayout.module.css";
import PropTypes from "prop-types";
import {
	selectCurrentPlayer,
	selectIsDraw,
	selectWinner,
} from "../../selectors";
import { useSelector } from "react-redux";

export function InformationLayout() {
	InformationLayout.propsTypes = {
		currentPlayer: PropTypes.string.isRequired,
		isDraw: PropTypes.func.isRequired,
		winner: PropTypes.string.isRequired,
	};

	const isDraw = useSelector(selectIsDraw);
	const winner = useSelector(selectWinner);
	const currentPlayer = useSelector(selectCurrentPlayer);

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
				{isDraw ? (
					<label className={styles.green__text}>Draw</label>
				) : null}

				{winner && (
					<label
						className={
							winner === "O"
								? styles.red__text
								: styles.blue__text
						}
					>
						{`Win player ${currentPlayer}!`}
					</label>
				)}

				{!winner && !isDraw ? (
					<label
						className={styles.black__text}
					>{`Walks player ${currentPlayer}...`}</label>
				) : null}
			</div>
		</>
	);
}
