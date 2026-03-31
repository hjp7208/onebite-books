'use client';

import deleteBookAction, { addBookAction } from "@/app/actions/book-actions";
import { useActionState } from "react";

export default function TestBookActionAdd() {
    const [state, formAddAction, isPending] = useActionState(
        addBookAction,
        null
    );

    return(
        <div className="mt-5">
            <h2>create Book Action</h2>
            <form action={formAddAction}>
                <input type="text" name="title" placeholder="책이름 입력" disabled={isPending} className="border p-1 rounded-lg"/><br /><br />
                <input type="text" name="author" placeholder="저자 입력" disabled={isPending} className="border p-1 rounded-lg"/><br /><br />
                <button disabled={isPending} type="submit" className="p-2 rounded-lg bg-blue-500 text-white shadow-sm hover:bg-blue-600 cursor-pointer">
                    {isPending ? '처리 중...' : '책 정보 생성 성공'}
                </button>
            </form>
        </div>
    )
}

export function TestBookActionDelete() {
    const [state, formDelAction, isPending] = useActionState(
        deleteBookAction,
        null
    );

    return(
        <div className="mt-5">
            <h2>delete Book Action</h2>
            <form action={formDelAction}>
                <input type="text" name="title" placeholder="책이름 입력" disabled={isPending} className="border p-1 rounded-lg"/><br /><br />
                <input type="text" name="author" placeholder="저자 입력" disabled={isPending} className="border p-1 rounded-lg"/><br /><br />
                <button disabled={isPending} type="submit" className="p-2 rounded-lg bg-blue-500 text-white shadow-sm hover:bg-blue-600 cursor-pointer">
                    {isPending ? '처리 중...' : '도서 삭제'}
                </button>
            </form>
        </div>
    )
}