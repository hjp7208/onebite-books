import BookDetailSkeleton, { ReviewListSkeleton } from "@/components/skeleton/book-detail-skeleton";

// /book/[id]/로 접근 시 트리거되는 loading
export default function BookDetailLoading() {
    return(
        <div className="max-w-2xl mx-auto p-8">
            {/* BookDetailSkeleton은 book/[id]/page.tsx 레이아웃과 동일한 구조여야 함. */}
            <BookDetailSkeleton />
            <ReviewListSkeleton />
        </div>
    );
}