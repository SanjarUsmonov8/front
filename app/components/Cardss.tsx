import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from "next/link";

export default async function Cardss() {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts');
    const json = await data.json();

    return (
        <div className="grid grid-cols-3 gap-8 mt-16">
            {json.map((items: any) => (
                <div key={items.id}>
                    <Card size="sm" className="mx-auto w-full max-w-sm">
                        <CardHeader>
                            <CardTitle>Small Card {items.id}</CardTitle>
                            <CardDescription>
                                {items.title}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p>
                                {items.body}
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Link href={`/cars/${items.id}`}>
                                <Button variant="outline" size="sm" className="w-full">
                                    Action
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                </div>
            ))}
        </div>
    )
}
