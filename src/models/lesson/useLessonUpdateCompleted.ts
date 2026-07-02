import { useTranslation } from 'next-i18next';

import { useNotification } from '@/core/notification/NotificationProvider';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { fetchNavigation } from '@/core/api/courses';
import { fetchLessonInfo } from '@/core/api/lessons';

const useLessonUpdateCompleted = (streamId?: string | undefined, withoutStreamId?: boolean) => {
    const queryClient = useQueryClient();
    const { showNotification } = useNotification();
    const { t } = useTranslation('lesson');
    const { query } = useRouter();

    return {
        handleCompleted: {
            onSuccess: async (res: any) => {
                const stream = streamId ?? null;

                {
                    !withoutStreamId && await queryClient.fetchQuery({
                        queryKey: ['navigation', query.course, stream],
                        queryFn: () => fetchNavigation(query.course as string, stream)
                    });
                }

                await queryClient.fetchQuery({
                    queryKey: ['lessonInfo', query.lesson],
                    queryFn: () => fetchLessonInfo(query.lesson as string)
                });

                showNotification({
                    variant: 'success',
                    title: t('LESSSON_UPDATE_SUCCESS_TITLE'),
                    description: t('LESSSON_UPDATE_SUCCESS_DESCRIPTION')
                });
            },
            onError: () => {
                showNotification({
                    variant: 'error',
                    title: t('LESSSON_UPDATE_ERROR_TITLE'),
                    description: t('LESSSON_UPDATE_ERROR_DESCRIPTION')
                });
            }
        }
    };

};

export default useLessonUpdateCompleted;