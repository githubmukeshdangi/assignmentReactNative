import { StyleSheet } from 'react-native'
import { font } from '../../theme';


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#b4b4e0',
    zIndex: 999,
    overflow: 'hidden',
    borderBottomLeftRadius:14,
    borderBottomRightRadius:14
 
  },

  arrowButton: {
    alignSelf: 'center',
    marginBottom: 10,
  },
  arrowTranform: {
    alignSelf: 'center',
    marginBottom: 10,
transform: [{rotate: '360deg'}]  },

  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listHeaderContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginHorizontal: 20,
  marginBottom: 20,
  marginTop: 10,
},

recentText: {
  fontSize: 16,
  color: '#000',
  fontFamily: font.poppinsMedium,
},

seeAllText: {
  fontSize: 14,
  color: '#6C63FF',
  fontFamily: font.poppinsMedium,
},
});
export default styles