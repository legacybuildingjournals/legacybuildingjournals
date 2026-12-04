import { Text, View } from "react-native";

/**
 * Longest price (in characters) that still fits beside "one-time payment" at
 * text-4xl on a 375pt-wide phone. Store prices are localised, so some currencies
 * come back far longer than "$99.99" (e.g. "Rp 1.599.000,00").
 */
const INLINE_MAX_CHARS = 8;

/**
 * Gift price headline. Short prices sit beside "one-time payment"; longer ones
 * get their own full-width line, and anything still too wide shrinks to fit
 * (down to half size) instead of running off the card.
 */
export function GiftPrice({ price }: { price: string }) {
	const stacked = price.length > INLINE_MAX_CHARS;

	return (
		<View className={stacked ? "gap-1" : "flex-row items-baseline gap-2"}>
			<Text
				className={`font-semibold text-4xl text-foreground ${stacked ? "" : "shrink"}`}
				numberOfLines={1}
				adjustsFontSizeToFit
				minimumFontScale={0.5}
				accessibilityLabel={`${price}, one-time payment`}
			>
				{price}
			</Text>
			<Text className="shrink-0 text-muted-foreground text-sm">
				one-time payment
			</Text>
		</View>
	);
}
