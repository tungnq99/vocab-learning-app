import { ReviewNotification } from './review-notification';
import { useUserProfile } from '@/hooks/use-user-profile';

export function GlobalReviewNotification() {
    const { data, isLoading } = useUserProfile();

    if (isLoading || !data?.user || !data?.profile?.learning_language_id) return null;

    return <ReviewNotification userId={data.user.id} languageId={data.profile.learning_language_id} />;
}
