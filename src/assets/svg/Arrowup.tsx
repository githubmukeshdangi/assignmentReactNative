import * as React from "react";
import Svg, { Path, G, Polygon } from "react-native-svg";
const Arrowup = (props) => (
  <Svg
    width="22px"
    height="22px"
    viewBox="0 0 48 48"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path d="M0 0h48v48H0z" fill="none" />
    <G id="Shopicon">
      <Polygon points="6.586,30.586 9.414,33.414 24,18.828 38.586,33.414 41.414,30.586 24,13.172  " />
    </G>
  </Svg>
);
export default Arrowup;
