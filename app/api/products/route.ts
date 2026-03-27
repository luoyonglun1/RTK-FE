import { NextRequest, NextResponse } from "next/server";

const baseApi = process.env.NEXT_PUBLIC_API
export async function GET() {

    // call to external api
    const res = await fetch(`${baseApi}/products`)
    const data = await res.json();
    return NextResponse.json(data);
}

export async function PUT(req: Request) {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id'); // Gets the 161 from the URL
    const body = await req.json();

    const res = await fetch(`${baseApi}/products/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
}

export async function POST(req: NextRequest) {
    //  await fetch(`${baseApi}/products`)
    const body = await req.json();
    const res = await fetch(`${baseApi}/products` , {
        method : "POST" ,
        headers: {
            'Content-Type' : "application/json"
        },
        body: JSON.stringify(body)

    })
    const data = await res.json()
    return NextResponse.json(data)
}

export async function DELETE(req: Request) {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    const res = await fetch(`${baseApi}/products/${id}`, {
        method: "DELETE",
    });

    // If backend returns 204 No Content, we can't do res.json()
    const data = res.status === 204 ? { message: "Deleted" } : await res.json();
    return NextResponse.json(data, { status: res.status });
}