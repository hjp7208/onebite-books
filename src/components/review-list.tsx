// 학습용으로 실제 API 없이 2초 지연으로 늘니 서버 시뮬레이션...
// 실제로 서비스 할 경우에는 fetch로 교체해서 작업

// 학습용 리뷰 데이터 생성
// 첫번째 string은 도서 id에 {}는 리뷰
const MOCK_REVIEWS: Record<string, {id: number; author: string; content: string; rating: number}[]> = {
    '1': [
        {id: 1, author: '김독자', content: '입문서로 최고', rating: 5},
        {id: 2, author: '박독자', content: '입문서로 별로', rating: 2},
        {id: 3, author: '이독자', content: '좋아요', rating: 4}
    ],

    '2': [
        {id: 1, author: '최타입', content: 'TypeScript 입문에 맞음', rating: 4},
        {id: 2, author: '정프론트', content: 'TypeScript 입문에 별로', rating: 3}
    ]
};

// 비동기 컴포넌트이고, await가 있다면, Next.js는 이 컴포넌트가 Suspence 경계로 분리합니다.
export default async function ReviewList({bookId}:{bookId: string}) {
    // 실제는 여기가 API 연동 작업이 있는 곳
    // const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/books/${bookId}/reviews`);
    // const reviews = await res.json();

    // 2초 지연 처리: 느린 API를 시뮬레이션 하기 위해 (Devtool -> Network 탭에서 확인 가능)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const reviews = MOCK_REVIEWS[bookId] ?? [];

    if(reviews.length === 0) {
        return(
            <p className="text-gray-400 text-center py-8">
                아직 리뷰 없음. 첫 번째 리뷰 작성
            </p>
        );
    }

    // 에러 발생 시 Suspense의 동작 확인을 위한 코드(테스트 후 주석 처리)
    // throw new Error('테스트 에러');

    // 리뷰가 있는 경우
    return(
        <div className="space-y-3">
            {reviews.map((r) => (
                <div key={r.id} className="p-4 border rounded-xl bg-white shadow-sm">
                    <div className="flex items-center justify-between">
                        <p>{r.author}</p>
                        {/* 별점 표시 */}
                        <span className="text-yellow-400 text-sm">
                            {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                        </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{r.content}</p>
                </div>
            ))}
        </div>
    )
}