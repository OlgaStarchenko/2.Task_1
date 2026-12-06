import { Component } from "react";
import PropTypes from "prop-types";
import { InformationLayout } from "./InformationLayout";

export class InformationContainer extends Component {
	render() {
		return <InformationLayout />;
	}
}

InformationContainer.propTypes = {
	currentPlayer: PropTypes.string.isRequired,
	isDraw: PropTypes.bool.isRequired,
	winner: PropTypes.string,
};
