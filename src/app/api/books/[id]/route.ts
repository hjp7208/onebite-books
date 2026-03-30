import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// 실제 DB에서 조회해서 작업하는 영역...
const MOCK_BOOKS = [
    { id: 1, title: '한 입 크기로 잘라먹는 리액트', author: '이정환'},
    { id: 2, title: '한 입 크기로 잘라먹는 타입스크립트', author: '이정환'},
    { id: 3, title: '모던 자바스크립트 Deep Dive', author: '이정모'}
];

// 공통 에러 응답 헬퍼 작성
function errorResponse(message: string, status: number) {
    return NextResponse.json({error: message}, {status});
};

// 타입스크립트를 위한 type 설정
type RouteContext = {params: Promise<{id: string}>};

// 도서 상세 - GET -> /api/books/:id
export async function GET(request:NextRequest, {params}: RouteContext) {
    // 특정 도서를 가져오는 기능 구현.
    // 1. params 값 가져오기
    const {id} = await params;
    const includeReviews = request.nextUrl.searchParams.get('include') === 'reviews';

    // 2. id 유효성 검사
    const numId = Number(id);
    if(!Number.isInteger(numId) || numId < 1) {
        return errorResponse('id 유효하지 않음', 400);
    }
    // 3. 있는 경우(200), 없는 경우(404)
    const book = MOCK_BOOKS.find(b => b.id === numId);
    
    if (!book) {
        return NextResponse.json(
        { message: "해당 도서를 찾을 수 없음." },
        { status: 404 } // Not Found
        );
    }

    return NextResponse.json({
        ...book,
        ...(includeReviews && {
            reviews: [
                {id: 1, content: '입문서로 최고', rating: 5},
                {id: 2, content: '실무에서 바로 적용', rating: 4}
            ]
        })
    });
}

// 도서 상세 - DELETE -> /api/books/:id
export async function DELETE(request:NextRequest, {params}: RouteContext) {
    // 1. params 값 가져오기
    const {id} = await params;

    // 2. 인증 확인
    // DELETE 데이터를 변경하기 때문에 반드시 권환 확인.
    const cookieStore = await cookies();
    const adminToken = cookieStore.get('admin-token');

    if(!adminToken) {
        return errorResponse('관리자 권한 없음', 401);
    }

    // 3. id 유효성 검사
    const numId = Number(id);
    if(!Number.isInteger(numId) || numId < 1) {
        return errorResponse('id 유효하지 않음', 400);
    }

    // 4. 있는 경우 삭제, 없는 경우 404
    const exists = MOCK_BOOKS.some(b => b.id === numId);
    if(!exists) {
        return errorResponse(`도서 ID ${id}를 찾을 수 없음`, 404)
    }
    
    // 실제 서비스: DB에서 삭제
    console.log(`도서 ${id} 삭제 완료`);
    return NextResponse.json({deleted: true, id});
}