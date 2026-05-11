import { StyleSheet } from "react-native";
import { font } from "../../theme";

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 18,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },

  middle: {
    flex: 1,
    marginLeft: 15,
  },

  title: {
    fontSize: 16,
    color: '#000',
    fontFamily:font.poppinsMedium
  },

  description: {
    color: '#8d8989',
    marginTop: 5,
    fontSize: 13,
    fontFamily:font.poppinsRegular
  },

  price: {
    fontFamily:font.poppinsMedium,
    fontSize: 14,
    color: '#19773d',
    marginLeft:20
  },
});
export default styles