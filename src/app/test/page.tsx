'use client';

import { useActionState } from "react";
import { addBookAction } from "../actions/book-actions";
import TestBookActionAdd, { TestBookActionDelete } from "@/components/test-book-action";

export default function TestBookActionPage() {
    const [state, formAction, isPending] = useActionState(
        addBookAction,
        null
    );

    return(
        <div>
            <TestBookActionAdd />
            <br />
            <hr />
            <TestBookActionDelete />
        </div>
    )
}