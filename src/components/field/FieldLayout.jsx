import { Component } from "react";
import PropTypes from "prop-types";
import styles from "./fieldLayout.module.css";

export class FieldLayout extends Component {
	getClassName(index) {
		const { winLine, winner } = this.props;

		let className = styles.button;

		if (index === 1 || index === 7) {
			className = `${styles.button} ${styles.border__left__right}`;
		}

		if (index === 3 || index === 5) {
			className = `${styles.button} ${styles.border__top__bottom}`;
		}

		if (index === 4) {
			className = `${styles.button} ${styles.border__all}`;
		}

		return winLine.includes(index)
			? `${className} ${winner === "O" ? styles.red__text : styles.blue__text}`
			: className;
	}

	render() {
		const { field, makeMove, isDraw } = this.props;

		return (
			<div className={styles.field__container}>
				{field.map((player, index) => (
					<button
						key={index}
						className={
							isDraw
								? `${this.getClassName(index)} ${styles.green__text}`
								: this.getClassName(index)
						}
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
};
