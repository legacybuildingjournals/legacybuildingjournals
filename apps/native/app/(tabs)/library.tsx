import { useUser } from "@clerk/expo";
import { api } from "@legacy-building/backend/convex/_generated/api";
import { useQuery } from "convex/react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Spinner } from "heroui-native";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { GiftHeaderButton } from "@/components/gift/gift-header-button";
import { JournalListItem } from "@/components/library/journal-list-item";
import { LibraryEmptyState } from "@/components/library/library-empty-state";
import {
	LIBRARY_GUTTER,
	LibraryShelf,
} from "@/components/library/library-shelf";
import { StoryTabs } from "@/components/library/story-tabs";
import { DashboardScreenHeader } from "@/components/navigation/dashboard-screen-header";
import { OurStoryEmptyState } from "@/components/sharing/our-story-empty-state";
import { useNativeCurrentUser } from "@/hooks/use-native-current-user";
import { nativeImages } from "@/lib/assets";
import {
	DEFAULT_STORY_TAB,
	isLibraryTab,
	type LibraryTab,
} from "@/lib/journal/story-types";

export default function LibraryScreen() {
	const router = useRouter();
	const { user } = useUser();
	const { convexUser } = useNativeCurrentUser();

	// `type` lets a caller land on a specific shelf — onboarding uses it to open
	// the shelf matching who the user said the journal is for.
	const { type } = useLocalSearchParams<{ type?: string }>();
	const [storyType, setStoryType] = useState<LibraryTab>(
		isLibraryTab(type) ? type : DEFAULT_STORY_TAB,
	);
	const journals = useQuery(api.journal.queries.listByType, {
		type: storyType,
	});

	const displayName =
		convexUser?.name?.split(" ")[0] ??
		user?.firstName ??
		user?.fullName ??
		user?.username ??
		"Your";

	const goToCreate = () => {
		router.push({
			pathname: "/journal/create",
			// Journals reach Our Story only by being shared (spec #2).
			params: { type: storyType === "our_story" ? "my_story" : storyType },
		});
	};

	const hasJournals = journals !== undefined && journals.length > 0;

	return (
		<View className="flex-1 bg-library-canvas">
			<DashboardScreenHeader
				title={`${displayName}'s Library`}
				right={<GiftHeaderButton />}
			/>

			{/* The panelled wall (same image as web) stays put while the shelves
			    scroll over it. Each journal stands on its own shelf. */}
			<View className="flex-1">
				<Image
					source={nativeImages.libraryWall}
					resizeMode="stretch"
					accessible={false}
					className="absolute inset-0 h-full w-full"
				/>
				<ScrollView
					className="flex-1"
					contentContainerClassName="grow gap-4 py-6"
					contentContainerStyle={{ paddingHorizontal: LIBRARY_GUTTER }}
					showsVerticalScrollIndicator={false}
				>
					<StoryTabs value={storyType} onChange={setStoryType} />

					<View className="mt-4 flex-1">
						{journals === undefined ? (
							<View className="items-center justify-center py-12">
								<Spinner size="lg" />
							</View>
						) : journals.length === 0 && storyType === "our_story" ? (
							<OurStoryEmptyState
								onGoToMyStory={() => setStoryType("my_story")}
							/>
						) : journals.length === 0 ? (
							<LibraryEmptyState
								ctaLabel="Begin Your Legacy"
								onPressCta={goToCreate}
							/>
						) : (
							journals.map((journal) => (
								<LibraryShelf key={journal._id}>
									<JournalListItem
										title={journal.title}
										dateMs={journal.dateMs}
										coverImageUrl={journal.coverImageUrl}
										isShared={journal.isShared}
										onPress={() =>
											router.push({
												pathname: "/journal/[journalId]",
												params: { journalId: journal._id },
											})
										}
										onAddEntry={() =>
											router.push({
												pathname: "/journal/[journalId]/new-entry",
												params: { journalId: journal._id },
											})
										}
									/>
								</LibraryShelf>
							))
						)}
					</View>

					{hasJournals && storyType !== "our_story" ? (
						<View className="pb-4">
							<Pressable
								onPress={goToCreate}
								accessibilityRole="button"
								accessibilityLabel="Create journal"
								className="h-14 items-center justify-center rounded-full border border-border/50 bg-background active:scale-[0.98] active:opacity-90"
								style={{
									shadowColor: "#000",
									shadowOpacity: 0.2,
									shadowRadius: 12,
									shadowOffset: { width: 0, height: 4 },
									elevation: 6,
								}}
							>
								<Text className="font-semibold text-base text-primary">
									Create Journal
								</Text>
							</Pressable>
						</View>
					) : null}
				</ScrollView>
			</View>
		</View>
	);
}
