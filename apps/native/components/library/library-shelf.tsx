import type { ReactNode } from "react";
import { Image, View } from "react-native";

import { nativeImages } from "@/lib/assets";

/** Fixed height of a library journal card, so every shelf lines up. */
export const JOURNAL_CARD_HEIGHT = 224;
/** Space from one shelf to the next card above it. */
const SHELF_GAP = 64;
/** The card's bottom sits this far onto the shelf's top surface (web uses 5px). */
const SHELF_OVERLAP = 5;
/** Visible part of the shelf image: the shelf itself plus its soft shadow. */
const SHELF_VISIBLE_HEIGHT = 52;
/** library-shelf.webp is 1280×720 with the shelf along its top edge. */
const SHELF_IMAGE_RATIO = 1280 / 720;

/** Horizontal padding of the library list; the shelf bleeds past it. */
export const LIBRARY_GUTTER = 20;

/**
 * One shelf with one journal standing on it. In portrait there's room for a
 * single journal per shelf, so each card gets its own. The shelf is drawn
 * behind the card and runs the full screen width, like a shelf on the wall.
 * Same image and proportions as the web library.
 */
export function LibraryShelf({ children }: { children: ReactNode }) {
	return (
		<View style={{ height: JOURNAL_CARD_HEIGHT + SHELF_GAP }}>
			<View
				pointerEvents="none"
				accessible={false}
				className="absolute overflow-hidden"
				style={{
					top: JOURNAL_CARD_HEIGHT - SHELF_OVERLAP,
					left: -LIBRARY_GUTTER,
					right: -LIBRARY_GUTTER,
					height: SHELF_VISIBLE_HEIGHT,
				}}
			>
				<Image
					source={nativeImages.libraryShelf}
					resizeMode="stretch"
					className="w-full"
					style={{ aspectRatio: SHELF_IMAGE_RATIO }}
				/>
			</View>
			{children}
		</View>
	);
}
