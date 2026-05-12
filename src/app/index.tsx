import CalculatorButton from '@/components/CalculatorButton'
import ThemeText from '@/components/ThemeText'
import { Colors } from '@/constants/Colors'
import { useCalculator } from '@/hooks/useCalculator'
import React from 'react'
import { View } from 'react-native'
import { globalStyles } from '../../styles/global-styles'

const CalculatorApp = () => {

  const { 
    formula, 
    prevNumber, 
    buildNumber, 
    clean, 
    toggleSign, 
    deleteLast, 
    divideOperation, 
    multiplyOperation, 
    substractOperation, 
    addOperation,
    calculateSubResult,
    calculateResult,
  } =useCalculator();
  return (
    <View style={globalStyles.calculatorContainer}>
        <View style={{paddingHorizontal: 20, marginBottom: 20}}>
            <ThemeText variant='h1'>{formula}</ThemeText>

            {
                formula === prevNumber ? (
                    <ThemeText variant='h2'> </ThemeText>
                ): (
                    <ThemeText variant='h2'>{prevNumber}</ThemeText>
                )
            }

        </View>
        {/* Fila de botones */}
        <View style={globalStyles.row}>
            <CalculatorButton label="C" blackText onPress={clean} color = {Colors.lightGray} />
            <CalculatorButton label="+/-" blackText onPress={toggleSign} color = {Colors.lightGray} />
            <CalculatorButton label="del" blackText onPress={deleteLast} color = {Colors.lightGray} />
            <CalculatorButton label="÷" onPress={divideOperation} color = {Colors.orange} />
        </View>
        {/* Fila de botones */}
        <View style={globalStyles.row}>
            <CalculatorButton label="7" onPress={() => buildNumber('7')}  />
            <CalculatorButton label="8" onPress={() => buildNumber('8')}  />
            <CalculatorButton label="9" onPress={() => buildNumber('9')}  />
            <CalculatorButton label="x" onPress={multiplyOperation} color = {Colors.orange} />
        </View>
        {/* Fila de botones */}
        <View style={globalStyles.row}>
            <CalculatorButton label="4" onPress={() => buildNumber('4')}  />
            <CalculatorButton label="5" onPress={() => buildNumber('5')}  />
            <CalculatorButton label="6" onPress={() => buildNumber('6')}  />
            <CalculatorButton label="-" onPress={substractOperation} color = {Colors.orange} />
        </View>
        {/* Fila de botones */}
        <View style={globalStyles.row}>
            <CalculatorButton label="1" onPress={() => buildNumber('1')}  />
            <CalculatorButton label="2" onPress={() => buildNumber('2')}  />
            <CalculatorButton label="3" onPress={() => buildNumber('3')}  />
            <CalculatorButton label="+" onPress={addOperation} color = {Colors.orange} />
        </View>
        {/* Fila de botones */}
        <View style={globalStyles.row}>
            <CalculatorButton label="0" blackText doubleSize onPress={() => buildNumber('0')} color = {Colors.lightGray} />
            <CalculatorButton label="." blackText onPress={() => buildNumber('.')} color = {Colors.lightGray} />
            <CalculatorButton label="=" onPress={calculateResult} color = {Colors.orange} />
                {/* Te quedaste en el ultimo video en el minuto 7:23 */}
            
        </View>
    </View>
  )
}

export default CalculatorApp                    