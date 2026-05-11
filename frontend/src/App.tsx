import { useState } from 'react'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'

interface Props {
    greetFn: (name: string) => Promise<string>
}

export function App({ greetFn }: Props) {
    const [name, setName] = useState('')
    const [result, setResult] = useState('')

    const handleGreet = async () => {
        if (!name) return
        const res = await greetFn(name)
        setResult(res)
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>MyApp</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Input
                        placeholder="이름을 입력하세요"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                    <Button onClick={handleGreet} className="w-full">
                        인사하기
                    </Button>
                    {result && <p className="text-center text-gray-700">{result}</p>}
                </CardContent>
            </Card>
        </div>
    )
}