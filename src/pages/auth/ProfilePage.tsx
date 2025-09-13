
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ChangePasswordForm from "@/components/profile/ChangePasswordForm";
import { countries } from "@/lib/countries";

const profileFormSchema = z.object({
    username: z.string(),
    email: z.string().email(),
    firstName: z.string().min(1, { message: "First name is required." }),
    country: z.string().min(1, { message: "Country is required." }),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const ProfilePage = () => {
    const { user, updateUser, updateAvatar } = useAuth();
    const [countrySearch, setCountrySearch] = useState("");

    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: {
            username: user?.username || "",
            email: user?.email || "",
            firstName: user?.firstName || "",
            country: user?.country || "",
        },
    });

    React.useEffect(() => {
        if (user) {
            form.reset({
                username: user.username,
                email: user.email,
                firstName: user.firstName,
                country: user.country,
            });
        }
    }, [user, form]);

    const onSubmit = async (values: ProfileFormValues) => {
        try {
            const dataToUpdate = {
                firstName: values.firstName,
                country: values.country,
            };
            await updateUser(dataToUpdate);
            toast.success("Profile updated successfully!");
        } catch (error: any) {
            toast.error(error.message || "Failed to update profile.");
        }
    };

    const handleAvatarChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select an image file.");
            return;
        }

        try {
            await updateAvatar(file);
            toast.success("Avatar updated successfully!");
        } catch (error: any) {
            toast.error(error.message || "Failed to update avatar.");
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    if (!user) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p>Loading profile...</p>
            </div>
        )
    }

    return (
        <>
            <h1 className="text-4xl font-bold text-primary mb-8 animate-fade-in-up">Edit Profile</h1>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <Card>
                    <CardHeader>
                        <CardTitle>Account Details</CardTitle>
                        <CardDescription>Update your personal information. Username and email cannot be changed.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col sm:flex-row gap-8">
                            <div className="flex flex-col items-center gap-4 pt-4">
                                <Avatar className="h-32 w-32">

                                    <AvatarImage src={user.avatar} alt={user.username} />
                                    <AvatarFallback>{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                                </Avatar>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleAvatarChange}
                                    className="hidden"
                                    accept="image/*"
                                />
                                <Button variant="outline" onClick={handleButtonClick}>Change Picture</Button>
                            </div>
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex-1">
                                    <FormField name="username" control={form.control} render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Username</FormLabel>
                                            <FormControl><Input {...field} readOnly className="bg-muted cursor-not-allowed" /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField name="email" control={form.control} render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email</FormLabel>
                                            <FormControl><Input {...field} readOnly className="bg-muted cursor-not-allowed" /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField name="firstName" control={form.control} render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>First Name</FormLabel>
                                            <FormControl><Input placeholder="John" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField name="country" control={form.control} render={({ field }) => {
                                        const filteredCountries = countries.filter(
                                            (country) =>
                                                country.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
                                                country.code.toLowerCase().includes(countrySearch.toLowerCase())
                                        );

                                        return (
                                            <FormItem>
                                                <FormLabel>Country</FormLabel>
                                                <FormControl>
                                                    <Select
                                                        key={field.value} // force remount
                                                        value={field.value}
                                                        onValueChange={(value) => {
                                                            field.onChange(value);
                                                            // handleCountryName(value);
                                                        }}
                                                    >
                                                        <SelectTrigger className="w-full">
                                                            <SelectValue placeholder="Select country">
                                                                {field.value && (() => {
                                                                    const selectedCountry = countries.find(c => c.name === field.value);
                                                                    if (!selectedCountry) return null;
                                                                    return (
                                                                        <span className="flex items-center gap-2">
                                                                            <img
                                                                                src={`https://flagcdn.com/w20/${selectedCountry.code.toLowerCase()}.png`}
                                                                                alt={selectedCountry.name}
                                                                                width={20}
                                                                                height={15}
                                                                                style={{ borderRadius: 2, objectFit: 'cover' }}
                                                                                loading="lazy"
                                                                            />
                                                                            {selectedCountry.name}
                                                                        </span>
                                                                    );
                                                                })()}
                                                            </SelectValue>
                                                        </SelectTrigger>
                                                        <SelectContent className="max-h-64 overflow-y-auto">
                                                            <div className="px-2 py-2 sticky top-0 bg-background z-10">
                                                                <input
                                                                    type="text"
                                                                    value={countrySearch}
                                                                    onChange={(e) => setCountrySearch(e.target.value)}
                                                                    placeholder="Search country..."
                                                                    className="w-full px-2 py-1 border rounded text-sm"
                                                                />
                                                            </div>
                                                            {filteredCountries.length === 0 ? (
                                                                <div className="px-2 py-2 text-muted-foreground text-sm">No countries found</div>
                                                            ) : (
                                                                filteredCountries.map((country) => (
                                                                    <SelectItem key={country.code} value={country.name}>
                                                                        <span className="flex items-center gap-2">
                                                                            <img
                                                                                src={`https://flagcdn.com/w20/${country.code.toLowerCase()}.png`}
                                                                                alt={country.name}
                                                                                width={20}
                                                                                height={15}
                                                                                style={{ borderRadius: 2, objectFit: 'cover' }}
                                                                                loading="lazy"
                                                                            />
                                                                            <span>{country.name}</span>
                                                                        </span>
                                                                    </SelectItem>
                                                                ))
                                                            )}
                                                        </SelectContent>
                                                    </Select>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        );
                                    }} />
                                    <Button type="submit" disabled={form.formState.isSubmitting || !form.formState.isDirty}>
                                        {form.formState.isSubmitting ? 'Saving...' : 'Save Changes'}
                                    </Button>
                                </form>
                            </Form>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="mt-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <ChangePasswordForm />
            </div>
        </>
    );
}

export default ProfilePage;
