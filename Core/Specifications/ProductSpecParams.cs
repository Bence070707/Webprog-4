using System;

namespace Core.Specifications;

public class ProductSpecParams
{
    private const int MaxPageSize = 50;
    public int PageIndex { get; set; } = 1;

    private int _pageSize = 6;
    public int PageSize
    {
        get => _pageSize;
        set => _pageSize = (value > MaxPageSize) ? MaxPageSize : value;
    }

    public List<string> Brand
    {
        get => field;
        set
        {
            field = [.. value.SelectMany(b => b.Split(',', StringSplitOptions.RemoveEmptyEntries))];
        }
    } = [];

    public List<string> Type
    {
        get => field;
        set
        {
            field = [.. value.SelectMany(t => t.Split(',', StringSplitOptions.RemoveEmptyEntries))];
        }
    } = [];

    public string? Sort { get; set; }

    public string? Search
    {
        get => field ?? "";
        set => field = value?.ToLower();
    }
}
