import { Ionicons } from "@expo/vector-icons";
import { useThemeColor } from "heroui-native";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

import { JOURNAL_CARD_HEIGHT } from "@/components/library/library-shelf";
import { nativeImages } from "@/lib/assets";
import { formatDate } from "@/lib/journal/formatDate";

type JournalListItemProps = {
	title: string;
	dateMs: number;
	coverImageUrl?: string | null;
	onPress?: () => void;
	onAddEntry?: () => void;
	/** Figma: green "Shared Journal" pill (shown beside the date). */
	isShared?: boolean;
};

/**
 * Library card, same layout as the web JournalCard: a framed cover on top and
 * a teal title/date footer with an add-entry button. Fixed height so it stands
 * on a shelf (see LibraryShelf). Journals without a cover photo, or whose
 * photo fails to load, show a Legacy Building book cover instead of a gap.
 */
export function JournalListItem({
	title,
	dateMs,
	coverImageUrl,
	onPress,
	onAddEntry,
	isShared = false,
}: JournalListItemProps) {
	const primary = useThemeColor("accent");
	const [imageFailed, setImageFailed] = useState(false);
	const showImage = Boolean(coverImageUrl) && !imageFailed;

	return (
		<Pressable
			onPress={onPress}
			accessibilityRole="button"
			accessibilityLabel={`Open journal ${title}`}
			className="overflow-hidden rounded-xl border border-border bg-background active:scale-[0.99] active:opacity-95"
			style={{
				height: JOURNAL_CARD_HEIGHT,
				shadowColor: "#000",
				shadowOpacity: 0.12,
				shadowRadius: 6,
				shadowOffset: { width: 0, height: 3 },
				elevation: 3,
			}}
		>
			<View className="min-h-0 flex-1 bg-primary/15 p-3">
				{showImage ? (
					<Image
						source={{ uri: coverImageUrl ?? undefined }}
						className="size-full rounded-lg"
						resizeMode="cover"
						accessibilityLabel=""
						onError={() => setImageFailed(true)}
					/>
				) : (
					<BlankJournalCover />
				)}
			</View>

			<View className="flex-row items-center gap-3 bg-primary px-5 py-3">
				<View className="min-w-0 flex-1">
					<Text
						className="font-semibold text-lg text-primary-foreground"
						numberOfLines={1}
					>
						{title}
					</Text>
					<View className="mt-0.5 flex-row items-center gap-2">
						<Text className="text-primary-foreground/85 text-sm">
							{formatDate(dateMs)}
						</Text>
						{/* In the title bar, not on the cover, so it never sits on
						    the edge of the photo. */}
						{isShared ? (
							<View className="rounded-full bg-green-50 px-2 py-0.5">
								<Text className="font-medium text-[11px] text-green-800">
									Shared Journal
								</Text>
							</View>
						) : null}
					</View>
				</View>

				<Pressable
					onPress={(e) => {
						e.stopPropagation();
						onAddEntry?.();
					}}
					accessibilityRole="button"
					accessibilityLabel={`Add entry to ${title}`}
					className="size-11 shrink-0 items-center justify-center rounded-full bg-background active:scale-95 active:opacity-85"
				>
					<Ionicons name="add" size={26} color={primary} />
				</Pressable>
			</View>
		</Pressable>
	);
}

/**
 * Stand-in cover: a teal clothbound book with a gold frame and the cream
 * Legacy Building mark, standing in the photo frame. Reads as a journal on
 * the shelf rather than a missing image.
 */
function BlankJournalCover() {
	return (
		<View className="flex-1 items-center justify-center">
			<View
				className="h-full items-center justify-center overflow-hidden rounded-r-lg rounded-l-sm bg-primary"
				style={{
					aspectRatio: BOOK_RATIO,
					shadowColor: "#000",
					shadowOpacity: 0.18,
					shadowRadius: 4,
					shadowOffset: { width: 2, height: 2 },
					elevation: 2,
				}}
			>
				{/* Spine */}
				<View className="absolute inset-y-0 left-0 w-2 bg-foreground/15" />
				{/* Gold frame */}
				<View className="absolute inset-y-2.5 right-2.5 left-4 rounded-sm border border-cover-gold/70" />
				{/* Whole logo at a fixed size, so it never crops or scales up. */}
				<View className="ml-1.5 items-center gap-2">
					<Image
						source={nativeImages.verticalLogo}
						resizeMode="contain"
						style={{ width: LOGO_WIDTH, height: LOGO_WIDTH / LOGO_RATIO }}
						accessibilityLabel=""
					/>
					<View className="h-px w-8 bg-cover-gold/80" />
				</View>
			</View>
		</View>
	);
}

/** Blank cover is a portrait book (3:4) standing in the photo frame. */
const BOOK_RATIO = 3 / 4;
/** logo-stacked.png is 634×435. */
const LOGO_RATIO = 634 / 435;
const LOGO_WIDTH = 52;
