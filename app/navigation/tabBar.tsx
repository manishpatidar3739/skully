import React from 'react';
import {
  View, TouchableOpacity, Text, Dimensions,
} from 'react-native';
import styles from './styles';
import { colors } from '../theme/colors';
import { DimensionsScale } from '../theme/Dimensions';
import strings from '../components/locales';
import { fonts } from '../theme/Fonts';

export const windowHeight = Dimensions.get('window').height;

const MyTabBar = ({ state, descriptors, navigation }: any) => {
  const focusedOptions = descriptors[state.routes[state.index].key].options;

  if (focusedOptions.tabBarVisible === false) {
    return null;
  }
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', (e: any) => {
      e.preventDefault();
    });
    return unsubscribe;
  }, [navigation]);
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          height: DimensionsScale.height * 0.08,
          backgroundColor: colors.secondaryTabColor,
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingHorizontal: 10,
        }}
      >
        {state.routes.map((route: any, index: any) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
                ? options.title
                : route.name;
          const isFocused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };
          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };
          return (
            <TouchableOpacity
              key={index}
              accessibilityRole="button"
              // @ts-ignore
              accessibilityStates={isFocused ? ['selected'] : []}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingBottom: 3,
              }}
            >
              {label === 'Home' ? (
                <View style={[styles.tabBarContain, { borderBottomWidth: isFocused ? 1 : 0, borderBottomColor: colors.commonWhiteColor }]}>
                  {/* <Image resizeMode='contain' style={[styles.iconStyles, { tintColor: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient }]} source={HOME_ICON_TAB_BAR} /> */}
                  <Text
                    style={[
                      styles.textName,
                      { color: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient, fontFamily: isFocused ? fonts.heavy : fonts.light }
                    ]}
                  >
                    {strings.homeLabel}
                  </Text>
                </View>
              ) : label === 'Search' ? (
                <View style={[styles.tabBarContain, { borderBottomWidth: isFocused ? 1 : 0, borderBottomColor: colors.commonWhiteColor }]}>
                  {/* <Image resizeMode='contain' style={[styles.iconStyles, { tintColor: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient }]} source={SEARCH_ICON_TAB_BAR} /> */}
                  <Text
                    style={[
                      styles.textName,
                     { color: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient, fontFamily: isFocused ? fonts.heavy : fonts.light }
                    ]}
                  >
                    {strings.searchLabel}
                  </Text>
                </View>
              ) : label === 'Sell' ? (
                <View style={[styles.tabBarContain, { borderBottomWidth: isFocused ? 1 : 0, borderBottomColor: colors.commonWhiteColor }]}>
                  {/* <Image resizeMode='contain' style={[styles.iconStyles, { tintColor: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient }]} source={SELL_ICON_TAB_BAR} /> */}
                  <Text
                    style={[
                      styles.textName,
                     { color: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient, fontFamily: isFocused ? fonts.heavy : fonts.light }
                    ]}
                  >
                    {strings.sellLabel}
                  </Text>
                </View>
              ) :
                label === 'Chat' ? (
                  <View style={[styles.tabBarContain, { borderBottomWidth: isFocused ? 1 : 0, borderBottomColor: colors.commonWhiteColor }]}>
                    {/* <Image resizeMode='contain' style={[styles.iconStyles, { tintColor: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient }]} source={CHAT_ICON_TAB_BAR} /> */}
                    <Text
                      style={[
                        styles.textName,
                       { color: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient, fontFamily: isFocused ? fonts.heavy : fonts.light }
                      ]}
                    >
                      {strings.chatLabel}
                    </Text>
                  </View>
                ) :
                  label === 'Profile' ? (
                    <View style={[styles.tabBarContain, { borderBottomWidth: isFocused ? 1 : 0, borderBottomColor: colors.commonWhiteColor }]}>
                      {/* <Image resizeMode='contain' style={[styles.iconStyles, { tintColor: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient }]} source={USER_ICON_TAB_BAR} /> */}
                      <Text
                        style={[
                          styles.textName,
                         { color: isFocused ? colors.commonWhiteColor : colors.primaryThemeGradient, fontFamily: isFocused ? fonts.heavy : fonts.light }
                        ]}
                      >
                        {strings.profileLabel}
                      </Text>
                    </View>
                  )
                    : null}
            </TouchableOpacity>
          );
        })}
      </View>
    </>
  );
};

export default MyTabBar;
