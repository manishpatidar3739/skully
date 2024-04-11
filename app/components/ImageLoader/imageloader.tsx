import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import { DimensionsScale } from '../../theme/Dimensions';
import { verticalScale } from '../../utils/scale';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import FastImage from 'react-native-fast-image'
import RNFS from 'react-native-fs';
import ProgressiveFastImage from "@freakycoder/react-native-progressive-fast-image";

interface ImageLoaderInterface {
    mainImageStyle?: any;
    resizeMode?: any;
    source: any;
}

const ImageLoader = (props: ImageLoaderInterface) => {
    const [loading, setLoading] = useState(true);

    const handleLoadStart = () => {
        setLoading(true);
    };

    const handleLoadEnd = () => {
        setLoading(false);
    };

    // const [localImagePath, setLocalImagePath] = useState('');
    // useEffect(() => {

    //     try {
    //         // Fetch the image from the API
    //   const imageURL:any = props.source.uri;

    //   // Define a local path where you want to save the image
    //   const localPath = RNFS.DocumentDirectoryPath;

    //   // Check if the image has already been saved locally
    //   RNFS.exists(localPath)
    //     .then((exists) => {
    //       if (exists) {
    //         const uri :any ={
    //             uri :localPath
    //         }
    //         const localImagePath = `file://${uri.uri}`;
    //         setLocalImagePath(localImagePath);
    //       } else {
    //         // Download and save the image if not saved locally
    //         RNFS.downloadFile({ fromUrl: imageURL, toFile: localPath }).promise
    //           .then(() => {
    //             const uri :any ={
    //                 uri :localPath
    //             }
    //             const localImagePath = `file://${uri.uri}`;
    //             setLocalImagePath(localImagePath);
    //           })
    //           .catch((error) => {
    //             console.error('Error downloading image:', error);
    //           });
    //       }
    //     });
    //     } catch (error) {
    //         console.log("🚀 ~ file: imageloader.tsx:55 ~ useEffect ~ error:", error)

    //     }

    // }, []);


    return (
        <>
            {loading &&
                <View style={[{ position: 'absolute', zIndex: 999 }, props.mainImageStyle]}>
                    <SkeletonPlaceholder>
                        <View style={props.mainImageStyle} />
                    </SkeletonPlaceholder>
                </View>
            }
            <FastImage
                resizeMode={props?.resizeMode}
                style={props?.mainImageStyle}
                source={props?.source}
                onLoadStart={handleLoadStart}
                onLoadEnd={handleLoadEnd}
            />
            {/* <ProgressiveFastImage
                 onLoadEnd={handleLoadEnd}
                onLoad={handleLoadStart}
                style={props?.mainImageStyle}
                source={props?.source}
                thumbnailSource={props?.source}
            /> */}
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
