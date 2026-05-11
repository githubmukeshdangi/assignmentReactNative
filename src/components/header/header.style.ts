import { StyleSheet } from "react-native";
import { font } from "../../theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  
  },

  heading: {
    flexDirection: 'row',
    alignItems:'center'
  },

  greeting: {
    color: '#000',
    fontSize: 23,
    fontFamily:font.poppinsMedium,
    
  },

  name: {
    color: '#000',
    fontSize: 23,
    fontFamily:font.poppinsMedium
  },

  buttonRow:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginTop:15
  },

  profileCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  balanceCard: {
    marginTop: 20,
  },
  flex:{
    flexDirection:'row',
    alignItems:'center'
  },

  balanceTitle: {
    color: '#000',
    fontSize: 12,
    fontFamily:font.poppinsRegular,
    marginLeft:5
  },

  balance: {
    fontSize: 34,
    fontFamily:font.poppinsBold,
    color: '#000',
  },
  pointText:{
    color:'#8f8d99'
  },

  bottomRow: {
    flexDirection: 'row',
    marginTop: 20,
    alignItems:'center',
    backgroundColor:'#fff',
    padding:5,
    borderRadius:50
  },
  withdrawBox:{
    backgroundColor:'#b4b4e0',
    padding:10,
    borderRadius:'50%',
    marginRight:10
  },
  wText:{
    color:'#000',
    fontSize:13,
    fontFamily:font.poppinsRegular,
  },

  smallLabel: {
    color: '#999',
    marginBottom: 5,
  },

  income: {
    color: 'green',
    fontWeight: 'bold',
    fontSize: 16,
  },

  expense: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default styles