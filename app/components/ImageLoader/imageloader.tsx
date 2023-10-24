import React, { useState } from 'react';
import { View, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import { DimensionsScale } from '../../theme/Dimensions';
import { verticalScale } from '../../utils/scale';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import FastImage from 'react-native-fast-image'

interface ImageLoaderInterface {
    mainImageStyle?: any;
    resizeMode?: any;
    source: ImageSourcePropType | undefined;
}

const ImageLoader = (props: ImageLoaderInterface) => {
    const [loading, setLoading] = useState(true);

    const handleLoadStart = () => {
        setLoading(true);
    };

    const handleLoadEnd = () => {
        setLoading(false);
    };

    return (
        <>
            {loading &&
                <View style={[{ position: 'absolute', zIndex: 999 }, props.mainImageStyle]}>
                    <SkeletonPlaceholder>
                        <View style={props.mainImageStyle} />
                    </SkeletonPlaceholder>
                </View>
            }
            {/* <Image
                resizeMode={props.resizeMode}
                source={props.source}
                style={props.mainImageStyle}
                onLoadStart={handleLoadStart}
                onLoadEnd={handleLoadEnd}
            /> */}
            <FastImage
                resizeMode={props.resizeMode}
                style={props.mainImageStyle}
                source={props.source}
                onLoadStart={handleLoadStart}
                onLoadEnd={handleLoadEnd}
            />
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainHatImageStyle: {
        width: DimensionsScale.width * 0.3 - 10,
        height: DimensionsScale.width * 0.3 - 10,
        borderRadius: verticalScale(8),
    },
});

export default ImageLoader;
