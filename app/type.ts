export type Project={
    id:string;
    title:string;
    description:string;
    image:string;
    url:string;
    startDate?:string|null;
    endDate?:string|null; // empty = still in progress
    category:string;
    featured:boolean;
};

export type StrapiResponse<T>={
    data:T[]
}
export type StrapiProject={
    id:string;
    documentId:string;
    title:string;
    description:string;
    image?:{
        url:string;
        formats?:{
            thumbnail?:{url:string};
            small?:{url:string};
            medium?:{url:string};
            large?:{url:string};
        }
    }
    url:string;
    startDate?:string|null;
    endDate?:string|null; // empty = still in progress
    category:string;
    featured:boolean;
}


