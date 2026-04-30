import CalculatorButton from '@/components/CalculatorButton'
import ThemeText from '@/components/ThemeText'
import { Colors } from '@/constants/Colors'
import React from 'react'
import { View } from 'react-native'
import { globalStyles } from '../../styles/global-styles'

const CalculatorApp = () => {
  return (
    <View style={globalStyles.calculatorContainer}>
        <View style={{paddingHorizontal: 20, paddingBottom: 20}}>
            <ThemeText variant='h1'>50 x 5000</ThemeText>
            <ThemeText variant='h2'>250</ThemeText>
        </View>
        {/* Fila de botones */}
        <View style={globalStyles.row}>
            <CalculatorButton label="C" blackText onPress={() => console.log('C')} color = {Colors.lightGray} />
            <CalculatorButton label="+/-" blackText onPress={() => console.log('+/-')} color = {Colors.lightGray} />
            <CalculatorButton label="del" blackText onPress={() => console.log('del')} color = {Colors.lightGray} />
            <CalculatorButton label="÷" onPress={() => console.log('÷')} color = {Colors.orange} />
        </View>
        {/* Fila de botones */}
        <View style={globalStyles.row}>
            <CalculatorButton label="7" onPress={() => console.log('7')}  />
            <CalculatorButton label="8" onPress={() => console.log('8')}  />
            <CalculatorButton label="9" onPress={() => console.log('9')}  />
            <CalculatorButton label="x" onPress={() => console.log('x')} color = {Colors.orange} />
        </View>
        {/* Fila de botones */}
        <View style={globalStyles.row}>
            <CalculatorButton label="4" onPress={() => console.log('4')}  />
            <CalculatorButton label="5" onPress={() => console.log('5')}  />
            <CalculatorButton label="6" onPress={() => console.log('6')}  />
            <CalculatorButton label="-" onPress={() => console.log('-')} color = {Colors.orange} />
        </View>
        {/* Fila de botones */}
        <View style={globalStyles.row}>
            <CalculatorButton label="1" blackText onPress={() => console.log('1')} color = {Colors.lightGray} />
            <CalculatorButton label="2" blackText onPress={() => console.log('2')} color = {Colors.lightGray} />
            <CalculatorButton label="3" blackText onPress={() => console.log('3')} color = {Colors.lightGray} />
            <CalculatorButton label="+" onPress={() => console.log('+')} color = {Colors.orange} />
        </View>
    </View>
  )
}

export default CalculatorApp                    