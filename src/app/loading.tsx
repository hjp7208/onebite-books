// 전역 loading.tsx
// 전체 웹에서 로딩이 걸리는 경우에 기본적으로 사용
// [loading.tsx]의 트리거 시점
// 1. 페이지 이동시: 트리거 됨
// 2. 같은 페이지 내에서 상태 변화 시에는 트리거되지 않음. (loading 동작 x)
// 3. API 요청 시에도 트리거 일어나지 않음

// 글로벌 loading
export default function GlobalLoading() {
    return (
        <div className="flex items-center justify-center min-h-[50vh]">
            <div className="flex flex-col items-center gap-3">
                {/* animate-spin : Tailwind CSS 회전 애니메이션 */}
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm text-gray-400">로딩 중...</p>
            </div>
        </div>
    );
}