import "@/global.css"
import { Text, View } from "react-native";
import {Link} from 'expo-router'
import Onboarding from "@/app/onboarding";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-success">
                Welcome to Home!
            </Text>
            <Link href="/onboarding" className={"mt-4 p-5 rounded bg-primary text-white"}>Go to Onboarding</Link>
            <Link href="/(auth)/sign-in" className={"mt-4 p-5 rounded bg-primary text-white"}>Sign In</Link>
            <Link href="/(auth)/sign-up" className={"mt-4 p-5 rounded bg-primary text-white"}>Create Account</Link>
            <Link href="/subscriptions/Spotify">Spotify Subscription</Link>
            <Link
                href={{
                    pathname: "/subscriptions/[id]",
                    params: {id:"claude"},
                }}
                >
                Claude Subscriptions
            </Link>
        </View>
    );
}