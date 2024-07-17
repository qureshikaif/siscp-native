import {View, Text} from 'react-native';
import React from 'react';

type TextRegularProps = {
  className?: string;
  text: string;
};

const TextRegular = ({className, text}: TextRegularProps) => {
  return (
    <View>
      <Text className={`font-lato-regular text-black ${className}`}>
        {text}
      </Text>
    </View>
  );
};

export default TextRegular;
