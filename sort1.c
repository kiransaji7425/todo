#include<stdio.h>
int swap(int x,int y)
{
    int temp;
    temp=x;
    x=y;
    y=temp;
}
selection(int a[],int n)
{
    for(int i=0;i<n-1;i++)
    {
        int min=i;
        for(int j=i+1;j<n;j++)
        {
            if(a[j]<a[min])
            {
                min=j;
            }
        }
        swap(a[i],a[min]);
    }
}
void main()
{
    int a[100],n;
    printf("enter the number of elements of the array");
    scanf("%d",&n);
    printf("enter %d elements",n);
    for(int i=0;i<n;i++)
    {
        scanf("%d",&a[i]);
    }
    selection(a,n);
    for(int i=0;i<n;i++)
    {
        printf("%d ",a[i]);
    }
}a5d3c27898bffd7a3c0b44aae5b09580