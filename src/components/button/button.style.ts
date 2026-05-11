import { StyleSheet } from "react-native";
import { font } from "../../theme";

const styles = StyleSheet.create({
  button: {
    width: '46%',
    height: 40,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#7B2CBF',
  },

  activeButton: {
    backgroundColor: '#3C096C',
  },

  inactiveButton: {
    backgroundColor: '#FFFFFF',
  },

  text: {
    fontSize: 12,
    fontFamily: font.poppinsMedium,
  },

  activeText: {
    color: '#FFFFFF',
  },

  inactiveText: {
    color: '#7B2CBF',
  },
});
export default styles